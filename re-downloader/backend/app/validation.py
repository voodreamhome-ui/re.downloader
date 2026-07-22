import ipaddress
import socket
from urllib.parse import urlparse

from fastapi import HTTPException

# Hanya domain platform yang benar-benar kita dukung yang boleh diproses.
# Ini krusial: tanpa whitelist ini, endpoint /api/download bisa dipakai untuk
# memicu yt-dlp/backend melakukan request ke URL sembarangan (SSRF), termasuk
# ke alamat internal (mis. metadata cloud, jaringan privat Render).
ALLOWED_DOMAINS = {
    "instagram.com", "www.instagram.com",
    "tiktok.com", "www.tiktok.com", "vm.tiktok.com", "vt.tiktok.com",
    "youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be",
    "facebook.com", "www.facebook.com", "m.facebook.com", "fb.watch",
    "twitter.com", "www.twitter.com", "x.com", "www.x.com",
}


def _is_public_ip(host: str) -> bool:
    """Pastikan hostname tidak mengarah ke IP privat/loopback/link-local."""
    try:
        infos = socket.getaddrinfo(host, None)
    except socket.gaierror:
        # Tidak bisa di-resolve — biarkan yt-dlp yang melaporkan error spesifiknya.
        return True
    for info in infos:
        ip_str = info[4][0]
        try:
            ip = ipaddress.ip_address(ip_str)
        except ValueError:
            continue
        if ip.is_private or ip.is_loopback or ip.is_link_local or ip.is_reserved or ip.is_multicast:
            return False
    return True


def validate_source_url(url: str) -> str:
    if len(url) > 2000:
        raise HTTPException(status_code=400, detail="Link terlalu panjang.")

    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https"):
        raise HTTPException(status_code=400, detail="Link harus menggunakan http/https.")

    host = (parsed.hostname or "").lower()
    if host not in ALLOWED_DOMAINS:
        raise HTTPException(
            status_code=400,
            detail="Platform belum didukung. Saat ini kami mendukung Instagram, TikTok, YouTube, Facebook, dan X.",
        )

    if not _is_public_ip(host):
        raise HTTPException(status_code=400, detail="Link tidak valid.")

    return url
