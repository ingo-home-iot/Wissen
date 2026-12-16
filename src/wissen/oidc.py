"""Sign-in through an OpenID Connect provider (Pocket ID, Authentik, Keycloak …).

Authorization Code flow with PKCE (S256), state and nonce. The provider is asked only when someone
signs in, never at start: if it is down, the app still starts and the own sign-in keeps working.

The ID token comes straight from the provider's token endpoint over TLS, with the client secret;
OpenID Connect Core 3.1.3.7 allows TLS to stand in for the signature check in this case. Issuer,
audience, expiry and nonce are checked all the same.
"""

from __future__ import annotations

import base64
import hashlib
import json
import secrets
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from dataclasses import dataclass

DISCOVERY_TTL = 3600       # seconds the provider's description is kept
PENDING_TTL = 600          # a sign-in must come back within ten minutes
SCOPES = "openid profile email groups"


class OidcError(Exception):
    """Something the person sees as a short reason (the text is a key for the UI)."""


@dataclass(frozen=True)
class OidcSettings:
    issuer: str = ""
    client_id: str = ""
    client_secret: str = ""
    name: str = "Pocket ID"        # shown on the button
    auto_create: bool = True       # unknown people get a plain account (no administrator)

    @property
    def enabled(self) -> bool:
        return bool(self.issuer and self.client_id and self.client_secret)


def _b64url(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def _payload(jwt: str) -> dict:
    try:
        part = jwt.split(".")[1]
        return json.loads(base64.urlsafe_b64decode(part + "=" * (-len(part) % 4)))
    except (IndexError, ValueError) as exc:
        raise OidcError("bad token") from exc


class Oidc:
    """`settings` is a function that returns the current OidcSettings (they live on the settings page)."""

    def __init__(self, settings):
        self._settings = settings if callable(settings) else (lambda: settings)
        self._lock = threading.Lock()
        self._meta: dict | None = None
        self._meta_for = ""
        self._meta_at = 0.0
        self._pending: dict[str, tuple[str, str, str, float]] = {}   # state -> nonce, verifier, redirect, time

    @property
    def settings(self) -> OidcSettings:
        return self._settings()

    @property
    def enabled(self) -> bool:
        return self.settings.enabled

    def forget(self) -> None:
        """Ask the provider again next time (after a change on the settings page)."""
        with self._lock:
            self._meta = None

    # ------------------------------------------------------------ network

    def _get(self, url: str, headers: dict | None = None) -> dict:
        req = urllib.request.Request(url, headers={"Accept": "application/json", "User-Agent": "Wissen/1",
                                                   **(headers or {})})
        return self._open(req)

    def _post(self, url: str, form: dict, headers: dict | None = None) -> dict:
        req = urllib.request.Request(url, data=urllib.parse.urlencode(form).encode(), method="POST",
                                     headers={"Accept": "application/json", "User-Agent": "Wissen/1",
                                              "Content-Type": "application/x-www-form-urlencoded", **(headers or {})})
        return self._open(req)

    @staticmethod
    def _open(req) -> dict:
        try:
            with urllib.request.urlopen(req, timeout=10) as res:
                return json.loads(res.read())
        except urllib.error.HTTPError as exc:
            raise OidcError("provider refused") from exc
        except (urllib.error.URLError, TimeoutError, OSError, ValueError) as exc:
            raise OidcError("provider unreachable") from exc

    def metadata(self) -> dict:
        issuer = self.settings.issuer.rstrip("/")
        with self._lock:
            if self._meta and self._meta_for == issuer and time.time() - self._meta_at < DISCOVERY_TTL:
                return self._meta
        meta = self._get(issuer + "/.well-known/openid-configuration")
        if not isinstance(meta, dict) or meta.get("issuer", "").rstrip("/") != issuer:
            raise OidcError("issuer mismatch")
        if not meta.get("authorization_endpoint") or not meta.get("token_endpoint"):
            raise OidcError("issuer mismatch")
        with self._lock:
            self._meta, self._meta_for, self._meta_at = meta, issuer, time.time()
        return meta

    # ------------------------------------------------------------- the flow

    def begin(self, redirect_uri: str) -> str:
        """The address of the provider's sign-in page for this attempt."""
        meta = self.metadata()
        state, nonce, verifier = secrets.token_urlsafe(24), secrets.token_urlsafe(24), secrets.token_urlsafe(48)
        challenge = _b64url(hashlib.sha256(verifier.encode()).digest())
        now = time.time()
        with self._lock:
            self._pending = {k: v for k, v in self._pending.items() if now - v[3] < PENDING_TTL}
            self._pending[state] = (nonce, verifier, redirect_uri, now)
        query = urllib.parse.urlencode({
            "response_type": "code", "client_id": self.settings.client_id, "redirect_uri": redirect_uri,
            "scope": SCOPES, "state": state, "nonce": nonce,
            "code_challenge": challenge, "code_challenge_method": "S256",
        })
        return meta["authorization_endpoint"] + ("&" if "?" in meta["authorization_endpoint"] else "?") + query

    def finish(self, state: str, code: str) -> dict:
        """Trade the code for the person's claims (sub, preferred_username, name, email, groups …)."""
        with self._lock:
            pending = self._pending.pop(state, None)
        if not pending or time.time() - pending[3] > PENDING_TTL:
            raise OidcError("expired")
        nonce, verifier, redirect_uri, _ = pending
        meta = self.metadata()
        basic = base64.b64encode(f"{urllib.parse.quote(self.settings.client_id, safe='')}:"
                                 f"{urllib.parse.quote(self.settings.client_secret, safe='')}".encode()).decode()
        tokens = self._post(meta["token_endpoint"], {
            "grant_type": "authorization_code", "code": code, "redirect_uri": redirect_uri, "code_verifier": verifier,
        }, {"Authorization": "Basic " + basic})
        claims = _payload(tokens.get("id_token", ""))
        aud = claims.get("aud")
        if claims.get("iss", "").rstrip("/") != self.settings.issuer.rstrip("/"):
            raise OidcError("bad token")
        if self.settings.client_id not in (aud if isinstance(aud, list) else [aud]):
            raise OidcError("bad token")
        if float(claims.get("exp", 0)) < time.time() - 60:
            raise OidcError("bad token")
        if not nonce or claims.get("nonce") != nonce:
            raise OidcError("bad token")
        if not claims.get("sub"):
            raise OidcError("bad token")
        # name and groups may come only from the userinfo endpoint; the ID token stays the authority for sub
        if tokens.get("access_token") and meta.get("userinfo_endpoint"):
            try:
                info = self._get(meta["userinfo_endpoint"], {"Authorization": "Bearer " + tokens["access_token"]})
                if info.get("sub") == claims["sub"]:
                    claims = {**info, **claims}
            except OidcError:
                pass
        return claims
