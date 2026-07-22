import base64
import hashlib
import hmac
import json
import time
from typing import Any

from app.config import get_settings

settings = get_settings()


def _sign(payload: bytes) -> str:
    sig = hmac.new(settings.secret_key.encode(), payload, hashlib.sha256).digest()
    return base64.urlsafe_b64encode(sig).decode().rstrip("=")


def make_stream_token(source_url: str, format_id: str) -> str:
    """Bungkus (source_url, format_id, expiry) jadi token bertanda tangan.

    Ini mencegah kita mengekspos link CDN mentah ke pengguna (yang sering
    expired dalam hitungan menit) dan mencegah endpoint /api/stream dipakai
    sebagai open proxy untuk URL sembarangan — hanya token yang kita
    tandatangani sendiri yang bisa dipakai untuk streaming.
    """
    payload = {
        "u": source_url,
        "f": format_id,
        "exp": int(time.time()) + settings.stream_token_ttl,
    }
    raw = json.dumps(payload, separators=(",", ":")).encode()
    body = base64.urlsafe_b64encode(raw).decode().rstrip("=")
    sig = _sign(raw)
    return f"{body}.{sig}"


class InvalidToken(Exception):
    pass


def verify_stream_token(token: str) -> dict[str, Any]:
    try:
        body, sig = token.split(".", 1)
        pad = "=" * (-len(body) % 4)
        raw = base64.urlsafe_b64decode(body + pad)
        expected_sig = _sign(raw)
        if not hmac.compare_digest(sig, expected_sig):
            raise InvalidToken("Tanda tangan token tidak valid.")
        payload = json.loads(raw)
        if int(payload.get("exp", 0)) < time.time():
            raise InvalidToken("Token sudah kedaluwarsa, proses ulang link-nya.")
        return payload
    except InvalidToken:
        raise
    except Exception as e:
        raise InvalidToken(f"Token tidak valid: {e}") from e
