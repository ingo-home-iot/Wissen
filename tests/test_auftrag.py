"""Changing Ordnung! fields from Wissen! (a cell, or the AI on a page), with "Rückgängig"; the AI task on a page."""

import io
import json
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient

from wissen import auftrag, ordnung
from wissen.app import create_app
from wissen.config import Settings

API = {"Authorization": "Bearer tok"}
PAGE = """---
title: Führerschein
id: fs0000aaaa
---

# Führerschein Hanna

Hier stehen die Kostn.

```ordnung
mappe: Führerschein Hanna
```
"""


class FakeOrdnung:
    """Ordnung! with two documents in the Mappe "Führerschein Hanna"; PUT replaces a record as Ordnung! does."""

    def __init__(self):
        self.felder = {
            "aaa111": {"vorlage": "rechnung", "werte": {"betrag": "500.00", "leistung": "Theorie"},
                       "quelle": {"betrag": "ki", "leistung": "hand"}, "zusatz": {}},
            "bbb222": {"vorlage": None, "werte": {}, "quelle": {}, "zusatz": {}},
        }
        self.sent = []
        self.readonly = set()

    def __call__(self, req, timeout=None):
        body = json.loads(req.data) if req.data else None
        method, url = req.get_method(), req.full_url
        self.sent.append((method, url, req.get_header("X-ordnung-user"), body))
        if "/mappen/aufstellung" in url:
            out = {"mappe": "Führerschein Hanna", "area": "gemeinsam", "writable": True,
                   "spalten": [{"name": "leistung", "label": "Leistung", "typ": "text"},
                               {"name": "betrag", "label": "Betrag", "typ": "betrag"}],
                   "zeilen": [{"id": k, "title": f"Rechnung {k}", "date": "2026-03-02", "tags": [],
                               "werte": dict(v["werte"])} for k, v in self.felder.items()]}
        elif "/felder" in url:
            doc = url.split("/documents/")[1].split("/")[0]
            if method == "PUT":
                werte = {k: (v.replace(" €", "").replace(",", ".") if k == "betrag" else v)
                         for k, v in body["werte"].items()}
                self.felder[doc] = {**body, "werte": werte}
            out = {**self.felder[doc], "writable": doc not in self.readonly}
        else:
            out = []
        return io.BytesIO(json.dumps(out).encode())


@pytest.fixture
def client(settings: Settings, monkeypatch) -> TestClient:
    page = settings.archive / "gemeinsam/Führerschein.md"
    page.write_text(PAGE, encoding="utf-8")
    fake = FakeOrdnung()
    monkeypatch.setattr(ordnung.urllib.request, "urlopen", fake)
    app = create_app(settings, background=False)
    app.state.index.scan()
    app.state.fake = fake
    app.state.calls = []
    app.state.answer = ""

    def complete(system, prompt, max_tokens=2000, effort="low", force=False):
        app.state.calls.append((system, prompt))
        return SimpleNamespace(text=app.state.answer, model="fake-1", cost=0.0123)
    app.state.ai.complete = complete
    app.state.ai.update({"enabled": True})
    c = TestClient(app)
    c.put("/api/ordnung", headers=API, json={"url": "https://ordnung.example", "token": "ord_geheim"})
    assert c.post("/api/login", json={"username": "oliver", "password": "geheim123"}).status_code == 200
    return c


def _page(client):
    return client.get("/api/documents/by-path", params={"path": "gemeinsam/Führerschein.md"}).json()


def test_a_cell_changes_one_field_and_keeps_the_rest(client: TestClient):
    fake = client.app.state.fake
    r = client.put("/api/ordnung/feld", json={"dok": "aaa111", "feld": "betrag", "wert": "120,00 €", "typ": "betrag",
                                              "titel": "Rechnung aaa111", "label": "Betrag"})
    assert r.status_code == 200, r.text
    assert r.json()["felder"] == [{"dok": "aaa111", "titel": "Rechnung aaa111", "feld": "betrag", "label": "Betrag",
                                   "typ": "betrag", "alt": "500.00", "neu": "120.00"}]
    rec = fake.felder["aaa111"]
    assert rec["werte"] == {"betrag": "120.00", "leistung": "Theorie"} and rec["vorlage"] == "rechnung"
    assert rec["quelle"] == {"betrag": "hand", "leistung": "hand"}      # typed by a person now
    assert fake.sent[-1][2] == "oliver"
    # an amount on a document without template stays an amount
    client.put("/api/ordnung/feld", json={"dok": "bbb222", "feld": "betrag", "wert": "80", "typ": "betrag"})
    assert fake.felder["bbb222"]["zusatz"] == {"betrag": {"typ": "betrag"}}
    # emptying a cell removes the field
    client.put("/api/ordnung/feld", json={"dok": "aaa111", "feld": "leistung", "wert": ""})
    assert "leistung" not in fake.felder["aaa111"]["werte"]
    # a document the person may only read is not touched
    fake.readonly.add("aaa111")
    before = dict(fake.felder["aaa111"]["werte"])
    assert client.put("/api/ordnung/feld", json={"dok": "aaa111", "feld": "betrag", "wert": "1"}).status_code == 403
    assert fake.felder["aaa111"]["werte"] == before
    assert client.put("/api/ordnung/feld", json={"dok": "../x", "feld": "betrag", "wert": "1"}).status_code == 422


def test_undo_puts_back_what_nobody_changed_since(client: TestClient):
    fake = client.app.state.fake
    assert client.get("/api/ordnung/rueckgaengig").json() == {}
    assert client.post("/api/ordnung/rueckgaengig").status_code == 404
    client.put("/api/ordnung/feld", json={"dok": "aaa111", "feld": "betrag", "wert": "120", "typ": "betrag"})
    last = client.get("/api/ordnung/rueckgaengig").json()
    assert last["was"] == "hand" and last["felder"][0]["alt"] == "500.00"
    r = client.post("/api/ordnung/rueckgaengig").json()
    assert [c["feld"] for c in r["zurueck"]] == ["betrag"] and r["uebersprungen"] == []
    assert fake.felder["aaa111"]["werte"]["betrag"] == "500.00"
    assert client.get("/api/ordnung/rueckgaengig").json() == {}
    # changed in Ordnung! meanwhile: left alone
    client.put("/api/ordnung/feld", json={"dok": "aaa111", "feld": "betrag", "wert": "120", "typ": "betrag"})
    fake.felder["aaa111"]["werte"]["betrag"] = "99.00"
    r = client.post("/api/ordnung/rueckgaengig").json()
    assert r["zurueck"] == [] and r["uebersprungen"][0]["neu"] == "120"
    assert fake.felder["aaa111"]["werte"]["betrag"] == "99.00"


def test_parse_and_blocks():
    assert auftrag.ordnung_blocks("x\n```ordnung\nmappe: A\nfilter: +Bezahlt\n```\n```ordnung\nB\n```\n") == ["A", "B"]
    got = auftrag.parse('<antwort>Erledigt.</antwort>\n<text>\n# T\n\nNeu.\n</text>\n'
                        '<felder>[{"dok": "aaa111", "feld": "Betrag", "wert": 120}, {"dok": "x", "feld": "../", "wert": "1"}]</felder>')
    assert got == {"antwort": "Erledigt.", "text": "# T\n\nNeu.", "felder": [{"dok": "aaa111", "feld": "betrag", "wert": "120"}]}
    assert auftrag.parse("Ich kann das nicht.") == {"antwort": "Ich kann das nicht.", "text": None, "felder": []}
    assert auftrag.parse("<antwort>Insgesamt **7.432,32 €**.</antwort>")["antwort"] == "Insgesamt 7.432,32 €."


def test_ai_task_proposes_and_stores_only_after_confirming(client: TestClient):
    fake = client.app.state.fake
    page = _page(client)
    client.app.state.answer = ('<antwort>Tippfehler korrigiert und den Betrag gesetzt.</antwort>\n'
                               '<text>\n# Führerschein Hanna\n\nHier stehen die Kosten.\n\n```ordnung\nmappe: Führerschein Hanna\n```\n</text>\n'
                               '<felder>[{"dok": "aaa111", "feld": "betrag", "wert": "120.00"},'
                               ' {"dok": "fremd99", "feld": "betrag", "wert": "1"}]</felder>')
    r = client.post(f"/api/documents/{page['id']}/auftrag", json={"auftrag": "Rechtschreibung und Betrag März auf 120 €"})
    assert r.status_code == 200, r.text
    p = r.json()
    system, prompt = client.app.state.calls[-1]
    assert "Rechtschreibung" in prompt and "Kostn" in prompt and '"id": "aaa111"' in prompt and "id: fs0000aaaa" not in prompt
    assert "-Hier stehen die Kostn." in p["diff"] and "+Hier stehen die Kosten." in p["diff"]
    assert p["felder"] == [{"dok": "aaa111", "titel": "Rechnung aaa111", "datum": "2026-03-02", "feld": "betrag",
                            "label": "Betrag", "typ": "betrag", "alt": "500.00", "neu": "120.00"}]   # not the stranger
    assert p["cost"] == 0.0123 and p["nur_fragen"] is False
    # nothing stored yet
    assert "Kostn" in client.get(f"/api/documents/{page['id']}/file").text
    assert fake.felder["aaa111"]["werte"]["betrag"] == "500.00"
    # confirmed: page with its head and a version, the field with "Rückgängig"
    r = client.post(f"/api/documents/{page['id']}/auftrag/anwenden",
                    json={"auftrag": "x", "text": p["text"], "base_version": p["version"],
                          "felder": [{k: f[k] for k in ("dok", "feld", "typ", "titel", "label")} | {"wert": f["neu"]}
                                     for f in p["felder"]]})
    assert r.status_code == 200, r.text
    text = client.get(f"/api/documents/{page['id']}/file").text
    assert text.startswith("---\ntitle: Führerschein\nid: fs0000aaaa\n---\n") and "die Kosten." in text
    assert len(client.get(f"/api/documents/{page['id']}/versions").json()) == 1
    assert fake.felder["aaa111"]["werte"]["betrag"] == "120.00"
    assert client.get("/api/ordnung/rueckgaengig").json()["was"] == "ki"
    # a stale proposal does not overwrite what happened since
    r = client.post(f"/api/documents/{page['id']}/auftrag/anwenden", json={"text": "alt", "base_version": p["version"]})
    assert r.status_code == 409


def test_ai_task_respects_excluded_areas_and_pdfs_only_answer(client: TestClient):
    page = _page(client)
    client.app.state.ai.update({"excluded_areas": ["gemeinsam"]})
    assert client.post(f"/api/documents/{page['id']}/auftrag", json={"auftrag": "x"}).status_code == 403
    assert "gemeinsam" not in client.get("/api/status").json()["ai_areas"]
    client.app.state.ai.update({"excluded_areas": []})
    assert "gemeinsam" in client.get("/api/status").json()["ai_areas"]
    from wissen.textextract import extract
    import functools
    client.app.state.index.extract_pending(functools.partial(extract, ocr=False))
    pdf = client.get("/api/documents?areas=gemeinsam&recursive=true&q=Rechtsschutz").json()["items"][0]
    client.app.state.answer = "<antwort>Es ist eine Rechtsschutzpolice.</antwort><text>böse</text>"
    p = client.post(f"/api/documents/{pdf['id']}/auftrag", json={"auftrag": "Was ist das?"}).json()
    assert p == {"antwort": "Es ist eine Rechtsschutzpolice.", "text": None, "diff": "", "felder": [],
                 "nur_fragen": True, "model": "fake-1", "cost": 0.0123}
