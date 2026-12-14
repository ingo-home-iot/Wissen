"""```ordnung: Wissen! fetches a Mappe's Aufstellung from Ordnung! on behalf of the person signed in."""

import io
import json
import urllib.error

import pytest
from fastapi.testclient import TestClient

from wissen import ordnung
from wissen.app import create_app
from wissen.config import Settings

API = {"Authorization": "Bearer tok"}
TABLE = {"mappe": "Führerschein Hanna", "area": "gemeinsam", "writable": True,
         "spalten": [{"name": "betrag", "label": "Betrag", "typ": "betrag"}],
         "zeilen": [{"id": "abc123", "title": "Abrechnung", "date": "2026-03-02", "tags": ["Bezahlt"],
                     "werte": {"betrag": "500.00"}}],
         "summen": {"betrag": {"summe": "500.00", "anzahl": 1}}, "ohne_felder": 0}


class FakeOrdnung:
    def __init__(self):
        self.sent = []
        self.status = 200

    def __call__(self, req, timeout=None):
        self.sent.append((req.full_url, dict(req.header_items())))
        if self.status != 200:
            raise urllib.error.HTTPError(req.full_url, self.status, "x", {}, None)
        body = TABLE if "/aufstellung" in req.full_url else [{"name": "Führerschein Hanna", "area": "gemeinsam", "count": 1}]
        return io.BytesIO(json.dumps(body).encode())


@pytest.fixture
def client(settings: Settings, monkeypatch) -> TestClient:
    fake = FakeOrdnung()
    monkeypatch.setattr(ordnung.urllib.request, "urlopen", fake)
    app = create_app(settings, background=False)
    app.state.fake = fake
    return TestClient(app)


def test_key_stays_on_the_server_and_the_person_goes_along(client: TestClient, settings: Settings):
    assert client.get("/api/ordnung/aufstellung?name=X", headers=API).status_code == 503   # not set up yet
    r = client.put("/api/ordnung", headers=API, json={"url": "https://ordnung.example/api/", "token": "ord_geheim"})
    assert r.json() == {"url": "https://ordnung.example", "link": "https://ordnung.example", "token_set": True, "ready": True,
                        "erinnern": ""}
    assert "ord_geheim" not in json.dumps(client.get("/api/ordnung", headers=API).json())
    assert oct((settings.data / "ordnung.json").stat().st_mode & 0o777) == "0o600"
    # an API key of Wissen! is nobody in Ordnung!: it gets nothing
    assert client.get("/api/ordnung/aufstellung?name=X", headers=API).status_code == 403
    assert client.app.state.fake.sent == []
    # a person signed in here asks with her own name
    client.app.state.users.create("hanna", "hanna-pass-2026", areas={"gemeinsam": "read"})
    login = client.post("/api/login", json={"username": "hanna", "password": "hanna-pass-2026"})
    assert login.status_code == 200, login.text
    r = client.get("/api/ordnung/aufstellung", params={"name": "Führerschein Hanna"})
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["zeilen"][0]["werte"]["betrag"] == "500.00" and body["link"] == "https://ordnung.example"
    assert body["writable"] is True      # the Mappe's area; Ordnung! checks each document again on writing
    url, headers = client.app.state.fake.sent[-1]
    assert url == "https://ordnung.example/api/mappen/aufstellung?name=F%C3%BChrerschein+Hanna"
    assert headers["Authorization"] == "Bearer ord_geheim" and headers["X-ordnung-user"] == "hanna"
    assert [m["name"] for m in client.get("/api/ordnung/mappen").json()] == ["Führerschein Hanna"]
    # what Ordnung! refuses is passed on, the key never
    client.app.state.fake.status = 404
    r = client.get("/api/ordnung/aufstellung", params={"name": "Fremd"})
    assert r.status_code == 404 and "ord_geheim" not in r.text
    client.app.state.fake.status = 401
    assert client.get("/api/ordnung/mappen").status_code == 502
    # only administrators see or change the settings
    assert client.get("/api/ordnung").status_code == 403
    assert client.put("/api/ordnung", json={"url": "https://boese.example"}).status_code == 403


def test_a_new_address_forgets_the_key(client: TestClient):
    client.put("/api/ordnung", headers=API, json={"url": "https://ordnung.example", "token": "ord_x",
                                                  "link": "https://ordnung.rohde.example"})
    r = client.put("/api/ordnung", headers=API, json={"url": "http://ordnung:8460"})
    assert r.json()["token_set"] is False and r.json()["link"] == "https://ordnung.rohde.example"
    assert client.put("/api/ordnung", headers=API, json={"url": "javascript:alert(1)"}).status_code == 400


# ------------------------------------------------------------------ Fristen

class FakeFristen:
    """Ordnung! answering the rubric Fristen; remembers method, path, person and body."""
    def __init__(self, fristen=None):
        self.sent = []
        self.fristen = fristen or []

    def __call__(self, req, timeout=None):
        body = json.loads(req.data) if req.data else None
        self.sent.append((req.get_method(), req.full_url, req.get_header("X-ordnung-user"), body))
        url = req.full_url
        if "/api/fristen" in url:
            out = {"heute": "2026-12-13", "tage": 31, "gruppen": [{"id": "oh", "name": "Oliver & Hanna", "areas": ["oliver"],
                                                                "fristen": self.fristen}], "bereiche": {"oliver": "Oliver"}}
        elif "/felder/vorlagen" in url:
            out = {"vorlagen": [{"id": "vertrag", "felder": [{"name": "anbieter", "typ": "text"}]}]}
        elif "/api/documents?" in url:
            out = {"items": [{"id": "abc123", "title": "Versicherungsschein", "date": "2026-11-06", "vorlage": None,
                              "path": "x", "sha256": "geheim"}]}
        else:
            out = {"ok": True, "werte": (body or {}).get("werte")}
        return io.BytesIO(json.dumps(out).encode())


def _signed_in(settings, monkeypatch, fake):
    monkeypatch.setattr(ordnung.urllib.request, "urlopen", fake)
    app = create_app(settings, background=False)
    c = TestClient(app)
    c.put("/api/ordnung", headers=API, json={"url": "https://ordnung.example", "token": "ord_geheim"})
    app.state.users.create("hanna", "hanna-pass-2026", areas={"gemeinsam": "read"})
    assert c.post("/api/login", json={"username": "hanna", "password": "hanna-pass-2026"}).status_code == 200
    return c


def test_rubric_fristen_asks_ordnung_as_the_person(settings: Settings, monkeypatch):
    fake = FakeFristen()
    c = _signed_in(settings, monkeypatch, fake)
    r = c.get("/api/fristen", params={"tage": 1100})
    assert r.status_code == 200 and r.json()["link"] == "https://ordnung.example"
    assert fake.sent[-1][:3] == ("GET", "https://ordnung.example/api/fristen?tage=1100", "hanna")
    for nur in ("versicherungen", "kommunikation", "energie"):
        assert c.get("/api/vertraege", params={"nur": nur}).status_code == 200
        assert fake.sent[-1][1] == f"https://ordnung.example/api/vertraege?nur={nur}"
    assert c.get("/api/vertraege", params={"nur": "alles"}).status_code == 422
    # filling in a contract: the folder's documents (no paths, no hashes) and the template
    r = c.get("/api/vertraege/ordner", params={"area": "oliver", "folder": "Versicherungen/ARAG"}).json()
    assert r["items"] == [{"id": "abc123", "title": "Versicherungsschein", "date": "2026-11-06", "vorlage": None}]
    assert r["vorlage"]["id"] == "vertrag"
    # the AI proposes (nothing stored), the person stores
    c.post("/api/vertraege/dokument/abc123/vorschlag")
    assert fake.sent[-1][0] == "POST" and "felder/ki?vorlage=vertrag&nur_vorschlag=true" in fake.sent[-1][1]
    c.put("/api/vertraege/dokument/abc123", json={"werte": {"anbieter": " ARAG ", "betrag": ""}})
    assert fake.sent[-1][0] == "PUT" and fake.sent[-1][3] == {"vorlage": "vertrag", "werte": {"anbieter": "ARAG"}}
    c.post("/api/vertraege/ordner", json={"area": "oliver", "folder": "Versicherungen/TK"})
    assert fake.sent[-1][3] == {"area": "oliver", "folder": "Versicherungen/TK", "kein_vertrag": True}
    # no other paths reach Ordnung!
    before = len(fake.sent)
    assert c.put("/api/vertraege/dokument/..%2Fusers", json={"werte": {}}).status_code in (404, 405, 422)
    assert c.get("/api/vertraege/dokument/ABC!").status_code in (404, 422) and len(fake.sent) == before


def test_reminders_once_per_step(settings: Settings, monkeypatch):
    item = {"art": "kuendigung", "datum": "2026-12-18", "tage": 5, "termin": "2027-03-18", "anbieter": "HUK",
            "sparte": "KFZ", "doc": {"id": "abc123", "title": "Police"}}
    fake = FakeFristen([item])
    monkeypatch.setattr(ordnung.urllib.request, "urlopen", fake)
    service = ordnung.OrdnungService(settings.data / "ordnung.json")
    service.update(url="https://ordnung.example", token="ord_geheim")
    pushed = []
    push = lambda title, body, prio: pushed.append((title, body, prio))
    sent = settings.data / "fristen.json"
    assert ordnung.remind(service, push, sent) == 0                     # nobody chosen: no reminders
    service.update(erinnern="oliver")
    assert ordnung.remind(service, push, sent) == 1
    assert pushed[0][0] == "Kündigen bis 18.12.2026: HUK KFZ" and "in 5 Tagen" in pushed[0][1] and pushed[0][2] == 4
    assert fake.sent[-1][2] == "oliver"
    assert ordnung.remind(service, push, sent) == 0                     # not twice
    # a push that fails is tried again the next day
    item2 = dict(item, doc={"id": "def456", "title": "Police 2"})
    fake.fristen = [item2]
    assert ordnung.remind(service, lambda *a: "down", sent) == 0
    assert ordnung.remind(service, push, sent) == 1
