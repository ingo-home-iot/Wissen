"""Ordnung!: the document archive next door.

Two things come from there, live:
- a ```ordnung block on a page shows the Aufstellung of a Mappe;
- the rubric "Fristen" shows deadlines, insurances and contracts from the contract fields kept at
  Ordnung!'s documents, lets a person fill in a contract (choose the document, let the AI
  propose, check, store) and sends the reminders by ntfy.

Ordnung! keeps the documents and their fields and does the arithmetic; Wissen! shows it.
Address and key are kept in ``ordnung.json`` in the data folder (0600). The key is one of
Ordnung!'s keys with the right "Andere App": it works only on behalf of the person named in
``X-Ordnung-User`` and only on a few routes – Ordnung! answers with exactly that person's rights.
The key never leaves this server; the browser only talks to Wissen!.
"""

from __future__ import annotations

import datetime as _dt
import json
import os
import re
import threading
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import asdict, dataclass
from pathlib import Path

TIMEOUT = 15
FREE_TYPES = ("text", "betrag", "datum", "zahl", "dauer")   # types a field outside a template may have
USER_HEADER = "X-Ordnung-User"


class OrdnungError(ValueError):
    def __init__(self, message: str, status: int = 400):
        super().__init__(message)
        self.status = status


@dataclass
class OrdnungConfig:
    url: str = ""          # where this server reaches Ordnung! (may be an address inside the host)
    link: str = ""         # where a browser reaches it, for links to documents; "" = url
    token: str = ""
    erinnern: str = ""     # the person whose deadlines are pushed by ntfy; "" = no reminders

    def public(self) -> dict:
        data = asdict(self)
        data.pop("token")
        data["token_set"] = bool(self.token)
        data["ready"] = bool(self.url and self.token)
        data["link"] = self.link or self.url
        return data


def _clean_url(url: str) -> str:
    url = (url or "").strip().rstrip("/")
    if url.endswith("/api"):
        url = url[: -len("/api")]
    if url and not re.match(r"^https?://[^/\s]+(/\S*)?$", url):
        raise OrdnungError("address must start with https://")
    return url


class OrdnungService:
    def __init__(self, path: Path):
        self.path = path
        self._lock = threading.Lock()

    def load(self) -> OrdnungConfig:
        try:
            raw = json.loads(self.path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return OrdnungConfig()
        known = OrdnungConfig.__dataclass_fields__.keys()
        return OrdnungConfig(**{k: v for k, v in raw.items() if k in known})

    def _save(self, config: OrdnungConfig) -> None:
        tmp = self.path.with_suffix(".tmp")
        tmp.write_text(json.dumps(asdict(config), indent=1, ensure_ascii=False), encoding="utf-8")
        os.chmod(tmp, 0o600)
        os.replace(tmp, self.path)

    def update(self, url: str | None = None, token: str | None = None, link: str | None = None,
               clear_token: bool = False, erinnern: str | None = None) -> OrdnungConfig:
        with self._lock:
            config = self.load()
            if url is not None:
                url = _clean_url(url)
                if url != config.url:
                    config.token = ""          # a key belongs to the address it was given for
                config.url = url
            if link is not None:
                config.link = _clean_url(link)
            if erinnern is not None:
                config.erinnern = erinnern.strip()
            if clear_token:
                config.token = ""
            elif token:
                config.token = token.strip()
            self._save(config)
            return config

    def _call(self, method: str, path: str, person: str, query: dict | None = None, body=None,
              timeout: int = TIMEOUT, missing: str = "no such Mappe in Ordnung! (or not visible to you)"):
        config = self.load()
        if not (config.url and config.token):
            raise OrdnungError("Ordnung! is not set up", 503)
        if not person or person == "api":
            raise OrdnungError("only a signed-in person can read from Ordnung!", 403)
        url = config.url + "/api/" + path + ("?" + urllib.parse.urlencode(query) if query else "")
        headers = {"Authorization": "Bearer " + config.token, USER_HEADER: person, "Accept": "application/json"}
        data = None
        if body is not None:
            data = json.dumps(body).encode("utf-8")
            headers["Content-Type"] = "application/json"
        req = urllib.request.Request(url, data=data, method=method, headers=headers)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as res:   # noqa: S310 - address set by an admin
                return json.loads(res.read() or b"null")
        except urllib.error.HTTPError as exc:
            if exc.code == 401:
                raise OrdnungError("Ordnung! refused the key", 502) from exc
            if exc.code == 403:
                raise OrdnungError("Ordnung! does not know this person or the key may not do this", 403) from exc
            if exc.code == 404:
                raise OrdnungError(missing, 404) from exc
            if exc.code in (400, 409, 422, 503):
                try:
                    detail = json.loads(exc.read() or b"{}").get("detail")
                except (ValueError, OSError):
                    detail = None
                raise OrdnungError(detail if isinstance(detail, str) else f"Ordnung! answered {exc.code}",
                                   400) from exc
            raise OrdnungError(f"Ordnung! answered {exc.code}", 502) from exc
        except (urllib.error.URLError, TimeoutError, OSError, ValueError) as exc:
            raise OrdnungError("Ordnung! cannot be reached", 502) from exc

    def _get(self, path: str, person: str, query: dict | None = None):
        return self._call("GET", path, person, query)

    def mappen(self, person: str) -> list[dict]:
        found = self._get("mappen", person) or []
        return [{"name": m.get("name"), "area": m.get("area"), "count": m.get("count")} for m in found]

    def aufstellung(self, person: str, name: str) -> dict:
        table = self._get("mappen/aufstellung", person, {"name": name}) or {}
        table["writable"] = bool(table.get("writable"))     # the Mappe's area; each document is checked again
        table["link"] = self.load().public()["link"]
        return table

    # ------------------------------------------------------------- Fristen & Verträge

    def _linked(self, data: dict) -> dict:
        data["link"] = self.load().public()["link"]
        return data

    def fristen(self, person: str, tage: int) -> dict:
        return self._linked(self._get("fristen", person, {"tage": tage}) or {})

    def vertraege(self, person: str, nur: str = "") -> dict:
        return self._linked(self._get("vertraege", person, {"nur": nur} if nur else None) or {})

    def haushalte(self, person: str) -> dict:
        return self._get("haushalte", person) or {}

    def set_haushalte(self, person: str, haushalte: list[dict]) -> dict:
        return self._call("PUT", "haushalte", person, body={"haushalte": haushalte}) or {}

    def ordner(self, person: str, area: str, folder: str) -> dict:
        """The documents of one folder, newest first – to choose the one that describes a contract."""
        found = self._get("documents", person, {"areas": area, "folder": folder, "sort": "date",
                                                "desc": "true", "limit": 60}) or {}
        items = [{"id": d.get("id"), "title": d.get("title"), "date": d.get("date"), "vorlage": d.get("vorlage")}
                 for d in found.get("items", [])]
        return self._linked({"items": items})

    def vorlage(self, person: str, name: str = "vertrag") -> dict:
        found = self._get("felder/vorlagen", person) or {}
        for v in found.get("vorlagen", []):
            if v.get("id") == name:
                return v
        raise OrdnungError("Ordnung! knows no such template", 502)

    def felder(self, person: str, doc_id: str) -> dict:
        return self._call("GET", f"documents/{doc_id}/felder", person, missing="document not found") or {}

    def set_felder(self, person: str, doc_id: str, vorlage: str, werte: dict) -> dict:
        return self._call("PUT", f"documents/{doc_id}/felder", person, body={"vorlage": vorlage, "werte": werte},
                          missing="document not found") or {}

    def vorschlag(self, person: str, doc_id: str) -> dict:
        """The AI of Ordnung! reads the document and proposes a contract's values – nothing is stored."""
        return self._call("POST", f"documents/{doc_id}/felder/ki", person,
                          {"vorlage": "vertrag", "nur_vorschlag": "true"}, timeout=120,
                          missing="document not found") or {}

    def kein_vertrag(self, person: str, area: str, folder: str, hide: bool) -> dict:
        return self._call("POST", "vertraege/ordner", person,
                          body={"area": area, "folder": folder, "kein_vertrag": hide}) or {}

    # ------------------------------------------------------------- change single fields
    # A cell of a ```ordnung table, or what the AI proposed on a page: one field of one document.
    # Ordnung! replaces a document's fields as a whole and keeps no history, so Wissen! reads the
    # record first, changes only the named fields and remembers the values before – per person,
    # the last change only – to take it back.

    def set_werte(self, person: str, doc_id: str, changes: dict[str, str], typen: dict[str, str] | None = None) -> dict:
        """Change some fields of a document, keep the rest. Returns {"alt": {...}, "neu": {...}, "felder": record}."""
        rec = self.felder(person, doc_id)
        if rec.get("writable") is False:
            raise OrdnungError("Ordnung! does not know this person or the key may not do this", 403)
        werte = dict(rec.get("werte") or {})
        quelle = dict(rec.get("quelle") or {})
        zusatz = dict(rec.get("zusatz") or {})
        alt = {}
        for name, value in changes.items():
            alt[name] = werte.get(name, "")
            value = (value or "").strip()
            if value:
                werte[name] = value
                quelle[name] = "hand"           # changed by a person (or confirmed by one)
            else:
                werte.pop(name, None)
                quelle.pop(name, None)
            typ = (typen or {}).get(name)
            if (value and not rec.get("vorlage") and name not in zusatz and typ in FREE_TYPES):
                zusatz[name] = {"typ": typ}     # an amount stays an amount on a document without template
        stored = self._call("PUT", f"documents/{doc_id}/felder", person,
                            body={"vorlage": rec.get("vorlage"), "werte": werte, "quelle": quelle, "zusatz": zusatz},
                            missing="document not found") or {}
        neu = {name: (stored.get("werte") or {}).get(name, "") for name in changes}
        return {"alt": alt, "neu": neu, "felder": stored}

    def _undo_path(self) -> Path:
        return self.path.with_name("ordnung-rueckgaengig.json")

    def _undo_all(self) -> dict:
        try:
            return json.loads(self._undo_path().read_text(encoding="utf-8"))
        except (OSError, ValueError):
            return {}

    def _undo_write(self, data: dict) -> None:
        path = self._undo_path()
        tmp = path.with_suffix(".tmp")
        tmp.write_text(json.dumps(data, indent=1, ensure_ascii=False), encoding="utf-8")
        os.chmod(tmp, 0o600)
        os.replace(tmp, path)

    def remember(self, person: str, what: str, changes: list[dict]) -> None:
        """changes: [{"dok", "titel", "feld", "label", "alt", "neu"}] – the person's last change."""
        changes = [c for c in changes if c.get("alt", "") != c.get("neu", "")]
        if not changes:
            return
        with self._lock:
            data = self._undo_all()
            data[person] = {"was": what, "am": _dt.datetime.now().isoformat(timespec="seconds"), "felder": changes}
            self._undo_write(data)

    def last_change(self, person: str) -> dict | None:
        return self._undo_all().get(person)

    def undo(self, person: str) -> dict:
        """Put back the values before the person's last change – where nobody changed them since."""
        last = self.last_change(person)
        if not last:
            raise OrdnungError("nothing to take back", 404)
        back, skipped = [], []
        by_doc: dict[str, list[dict]] = {}
        for c in last["felder"]:
            by_doc.setdefault(c["dok"], []).append(c)
        for doc_id, items in by_doc.items():
            now = (self.felder(person, doc_id).get("werte") or {})
            todo = {}
            for c in items:
                if now.get(c["feld"], "") == c.get("neu", ""):
                    todo[c["feld"]] = c.get("alt", "")
                else:
                    skipped.append(c)
            if todo:
                self.set_werte(person, doc_id, todo)
                back += [c for c in items if c["feld"] in todo]
        with self._lock:
            data = self._undo_all()
            if data.get(person, {}).get("am") == last["am"]:
                data.pop(person)
            self._undo_write(data)
        return {"zurueck": back, "uebersprungen": skipped}


# ------------------------------------------------------------------ reminders

# days before a deadline a push goes out; only the nearest step that is reached counts
NOTIFY_DAYS = {"kuendigung": (30, 7), "ende": (30,), "zahlung": (3,), "garantie": (30,)}


def due_reminders(items: list[dict], sent: set[str]) -> list[tuple[str, dict]]:
    """(key, item) for every deadline that has reached one of its reminder days and was not sent."""
    out = []
    for item in items:
        for lead in sorted(NOTIFY_DAYS.get(item.get("art"), ())):
            if 0 <= item["tage"] <= lead:
                key = f"{item['art']}:{item['doc']['id']}:{item['datum']}:{lead}"
                if key not in sent:
                    out.append((key, item))
                break
    return out


def _de(day: str) -> str:
    y, m, d = day.split("-")
    return f"{d}.{m}.{y}"


def _euro(amount: str) -> str:
    return f"{float(amount):,.2f} €".replace(",", "X").replace(".", ",").replace("X", ".")


def reminder_text(item: dict, household: str = "") -> tuple[str, str]:
    """Title and body of the push for a deadline, in German like the rest of the household."""
    who = item.get("anbieter") or item["doc"]["title"]
    what = item.get("sparte") or item.get("artikel") or ""
    name = f"{who} {what}".strip() if what and what.casefold() not in who.casefold() else who
    days = item["tage"]
    when = "heute" if days == 0 else "morgen" if days == 1 else f"in {days} Tagen"
    kind = item["art"]
    if kind == "kuendigung":
        title = f"Kündigen bis {_de(item['datum'])}: {name}"
        body = f"Letzter Tag zum Kündigen ist {when}, sonst verlängert sich der Vertrag zum {_de(item['termin'])}."
    elif kind == "ende":
        title = f"Vertrag endet {_de(item['datum'])}: {name}"
        body = f"Der Vertrag endet {when}."
    elif kind == "zahlung":
        money = " " + _euro(item["betrag"]) if item.get("betrag") else ""
        title = f"Zahlen bis {_de(item['datum'])}: {name}"
        body = f"Die Rechnung{money} ist {when} fällig und trägt noch nicht „Bezahlt“."
    else:
        title = f"Garantie endet {_de(item['datum'])}: {name}"
        body = f"Die Garantie läuft {when} ab."
    if household:
        body += f" ({household})"
    return title, body + " – Details in Wissen! unter Fristen."


def remind(service: OrdnungService, push, sent_path: Path) -> int:
    """Once a day: a push for every deadline of the chosen person that reached a reminder step.
    ``push(title, body, priority)`` sends one; every step goes out once (kept in ``sent_path``)."""
    person = service.load().erinnern
    if not person:
        return 0
    data = service._get("fristen", person, {"tage": 31})
    try:
        sent = set(json.loads(sent_path.read_text(encoding="utf-8")).get("gesendet", []))
    except (OSError, ValueError):
        sent = set()
    count = 0
    for group in data.get("gruppen", []):
        items = [x for x in group.get("fristen", []) if x.get("tage", -1) >= 0]
        for key, item in due_reminders(items, sent):
            title, body = reminder_text(item, group.get("name", "") if len(data["gruppen"]) > 1 else "")
            if push(title, body, 4 if item["tage"] <= 7 else 3):
                continue                                   # not sent: try again tomorrow
            sent.add(key)
            count += 1
    if count:
        tmp = sent_path.with_suffix(".tmp")
        tmp.write_text(json.dumps({"gesendet": sorted(sent)[-2000:], "stand": _dt.date.today().isoformat()},
                                  ensure_ascii=False), encoding="utf-8")
        os.replace(tmp, sent_path)
    return count
