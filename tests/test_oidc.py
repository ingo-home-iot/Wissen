"""Sign-in through Pocket ID (OpenID Connect), against a provider played by the test."""

import base64
import dataclasses
import json
import time
from urllib.parse import parse_qs, urlsplit

import pytest
from fastapi.testclient import TestClient

from wissen.app import create_app
from wissen.oidc import Oidc, OidcError, OidcSettings



def login(client: TestClient, name: str = "oliver", password: str = "geheim123") -> None:
    res = client.post("/api/login", json={"username": name, "password": password})
    assert res.status_code == 200, res.text

ISSUER = "https://id.example.test"


def _jwt(claims: dict) -> str:
    enc = lambda d: base64.urlsafe_b64encode(json.dumps(d).encode()).rstrip(b"=").decode()
    return enc({"alg": "RS256"}) + "." + enc(claims) + ".sig"


class Provider:
    """Answers like Pocket ID: discovery, token endpoint, userinfo."""

    def __init__(self, sub="sub-oliver", username="Oliver", name="Oliver Rohde"):
        self.sub, self.username, self.name = sub, username, name
        self.down = False
        self.tamper: dict = {}
        self.nonce = ""
        self.token_form: dict = {}

    def get(self, oidc, url, headers=None):
        if self.down:
            raise OidcError("provider unreachable")
        if url.endswith("/.well-known/openid-configuration"):
            return {"issuer": ISSUER, "authorization_endpoint": ISSUER + "/authorize",
                    "token_endpoint": ISSUER + "/api/oidc/token", "userinfo_endpoint": ISSUER + "/api/oidc/userinfo"}
        if url.endswith("/userinfo"):
            return {"sub": self.sub, "preferred_username": self.username, "name": self.name, "groups": ["familie"]}
        raise AssertionError(url)

    def post(self, oidc, url, form, headers=None):
        self.token_form = form
        claims = {"iss": ISSUER, "aud": "rundblick", "sub": self.sub, "exp": time.time() + 300,
                  "nonce": self.nonce, **self.tamper}
        return {"id_token": _jwt(claims), "access_token": "at"}


@pytest.fixture
def provider(monkeypatch):
    p = Provider()
    monkeypatch.setattr(Oidc, "_get", lambda self, url, headers=None: p.get(self, url, headers))
    monkeypatch.setattr(Oidc, "_post", lambda self, url, form, headers=None: p.post(self, url, form, headers))
    return p


def _app(settings, **oidc):
    cfg = OidcSettings(issuer=ISSUER, client_id="rundblick", client_secret="geheim", **oidc)
    return TestClient(create_app(dataclasses.replace(settings, oidc=cfg), background=False))


def _sign_in(client: TestClient, provider: Provider) -> object:
    res = client.get("/api/oidc/login", follow_redirects=False)
    assert res.status_code == 303
    query = parse_qs(urlsplit(res.headers["location"]).query)
    assert query["code_challenge_method"] == ["S256"] and query["redirect_uri"][0].endswith("/api/oidc/callback")
    provider.nonce = query["nonce"][0]
    return client.get(f"/api/oidc/callback?code=abc&state={query['state'][0]}", follow_redirects=False)


def test_off_without_settings(settings):
    client = TestClient(create_app(settings, background=False))
    assert client.get("/api/setup").json()["provider"] is None
    assert client.get("/api/oidc/login", follow_redirects=False).status_code == 404


def test_existing_account_is_linked_and_stays_linked(settings, provider):
    client = _app(settings)
    assert client.get("/api/setup").json()["provider"] == "Pocket ID"
    res = _sign_in(client, provider)
    assert res.status_code == 303 and res.headers["location"] == "/"
    assert client.get("/api/me").json()["name"] == "oliver"
    assert "code_verifier" in provider.token_form
    # renamed at the provider: the fixed id still finds the account
    client.cookies.clear()
    provider.username = "olli"
    _sign_in(client, provider)
    assert client.get("/api/me").json()["name"] == "oliver"
    # the own sign-in keeps working (the way in when Pocket ID is down)
    client.cookies.clear()
    login(client)


def test_unknown_person_gets_plain_account(settings, provider):
    client = _app(settings)
    provider.sub, provider.username, provider.name = "sub-lena", "Lena", "Lena Berger"
    _sign_in(client, provider)
    me = client.get("/api/me").json()
    assert me["name"] == "lena" and me["display_name"] == "Lena Berger" and not me["is_admin"]
    assert client.get("/api/users").status_code == 403
    # no password: the own sign-in does not open for an empty one
    client.cookies.clear()
    assert client.post("/api/login", json={"username": "lena", "password": ""}).status_code == 401


def test_no_new_accounts_when_switched_off(settings, provider):
    client = _app(settings, auto_create=False)
    provider.sub, provider.username = "sub-gast", "gast"
    res = _sign_in(client, provider)
    assert res.headers["location"] == "/?oidc=noaccount"
    assert client.get("/api/me").status_code == 401


def test_name_already_linked_to_someone_else(settings, provider):
    client = _app(settings)
    _sign_in(client, provider)                       # oliver ↔ sub-oliver
    client.cookies.clear()
    provider.sub = "sub-fremd"                       # another person calling themselves Oliver
    res = _sign_in(client, provider)
    assert res.headers["location"] == "/?oidc=noaccount"


@pytest.mark.parametrize("tamper", [{"iss": "https://evil.test"}, {"aud": "other-app"},
                                    {"exp": 1}, {"nonce": "wrong"}, {"sub": ""}])
def test_bad_tokens_are_refused(settings, provider, tamper):
    client = _app(settings)
    provider.tamper = tamper
    res = _sign_in(client, provider)
    assert res.headers["location"] == "/?oidc=failed"
    assert client.get("/api/me").status_code == 401


def test_state_works_once(settings, provider):
    client = _app(settings)
    res = client.get("/api/oidc/login", follow_redirects=False)
    state = parse_qs(urlsplit(res.headers["location"]).query)["state"][0]
    provider.nonce = parse_qs(urlsplit(res.headers["location"]).query)["nonce"][0]
    assert client.get(f"/api/oidc/callback?code=a&state={state}", follow_redirects=False).headers["location"] == "/"
    client.cookies.clear()
    again = client.get(f"/api/oidc/callback?code=a&state={state}", follow_redirects=False)
    assert again.headers["location"] == "/?oidc=expired"
    assert client.get("/api/oidc/callback?code=a&state=forged", follow_redirects=False).headers["location"] == "/?oidc=expired"


def test_provider_down_sends_back_to_own_sign_in(settings, provider):
    provider.down = True
    client = _app(settings)                          # starts although the provider is away
    res = client.get("/api/oidc/login", follow_redirects=False)
    assert res.headers["location"] == "/?oidc=unreachable"
    login(client)


def test_cancelled_at_provider(settings, provider):
    client = _app(settings)
    res = client.get("/api/oidc/callback?error=access_denied&state=x", follow_redirects=False)
    assert res.headers["location"] == "/?oidc=denied"


def test_provider_session_counts_as_second_factor_outside(settings, provider):
    app = create_app(dataclasses.replace(settings, oidc=OidcSettings(issuer=ISSUER, client_id="rundblick",
                                                                     client_secret="geheim")), background=False)
    app.state.security.update({"require_2fa_external": True})
    client = TestClient(app, client=("203.0.113.9", 5000))   # from outside
    _sign_in(client, provider)
    assert client.get("/api/me").status_code == 200


def test_settings_page_owns_the_provider(settings, provider):
    client = TestClient(create_app(settings, background=False))
    login(client)
    sec = client.get("/api/security").json()
    assert not sec["oidc_enabled"] and sec["oidc_callback"].endswith("/api/oidc/callback")
    # switching on needs address, client and secret
    assert client.put("/api/security", json={"oidc_enabled": True}).status_code == 400
    assert client.put("/api/security", json={"oidc_issuer": "ftp://x"}).status_code == 400
    res = client.put("/api/security", json={"oidc_enabled": True, "oidc_issuer": ISSUER + "/", "oidc_client_id": "rundblick",
                                            "oidc_client_secret": "geheim", "oidc_name": "Familie"})
    assert res.status_code == 200, res.text
    sec = res.json()
    assert sec["oidc_issuer"] == ISSUER and sec["has_oidc_secret"] and "oidc_client_secret" not in sec
    assert client.get("/api/setup").json()["provider"] == "Familie"
    assert client.post("/api/security/oidc/test").json()["issuer"] == ISSUER
    # another client: the old secret does not go along
    res = client.put("/api/security", json={"oidc_client_id": "anderer"})
    assert res.status_code == 400                    # still on, but now without a secret
    client.put("/api/security", json={"oidc_enabled": False, "oidc_client_id": "anderer"})
    sec = client.get("/api/security").json()
    assert not sec["has_oidc_secret"] and client.get("/api/setup").json()["provider"] is None


def test_environment_is_taken_over_once(settings, provider):
    app = create_app(dataclasses.replace(settings, oidc=OidcSettings(issuer=ISSUER, client_id="rundblick",
                                                                     client_secret="geheim")), background=False)
    assert app.state.security.load().oidc_enabled
    app.state.security.update({"oidc_enabled": False})
    again = create_app(dataclasses.replace(settings, oidc=OidcSettings(issuer=ISSUER, client_id="rundblick",
                                                                       client_secret="geheim")), background=False)
    assert not again.state.security.load().oidc_enabled     # switched off on the page stays off
