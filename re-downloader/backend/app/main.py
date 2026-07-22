import asyncio
import logging

import httpx
import yt_dlp
from fastapi import FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.errors import RateLimitExceeded
from slowapi.util import get_remote_address

from app.config import get_settings
from app.security import InvalidToken, make_stream_token, verify_stream_token
from app.validation import validate_source_url

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("re-downloader")

settings = get_settings()

limiter = Limiter(key_func=get_remote_address)

app = FastAPI(title="re. downloader API", docs_url="/docs" if settings.environment != "production" else None)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["GET"],
    allow_headers=["*"],
    max_age=3600,
)

YDL_OPTS = {
    "quiet": True,
    "no_warnings": True,
    "skip_download": True,
    "noplaylist": True,
    "socket_timeout": 15,
}


async def _extract_info(url: str) -> dict:
    loop = asyncio.get_event_loop()

    def _run():
        with yt_dlp.YoutubeDL(YDL_OPTS) as ydl:
            return ydl.extract_info(url, download=False)

    try:
        return await asyncio.wait_for(loop.run_in_executor(None, _run), timeout=settings.extract_timeout)
    except asyncio.TimeoutError:
        raise HTTPException(status_code=504, detail="Proses terlalu lama. Coba lagi.")
    except yt_dlp.utils.DownloadError as e:
        logger.info("yt-dlp gagal memproses url: %s", e)
        raise HTTPException(status_code=422, detail="Gagal memproses link. Pastikan link valid, publik, dan masih tersedia.")
    except Exception:
        logger.exception("Kesalahan tak terduga saat ekstraksi")
        raise HTTPException(status_code=500, detail="Terjadi kesalahan pada server. Coba lagi nanti.")


def _pick_formats(info: dict) -> list[dict]:
    candidates = []
    for f in info.get("formats", []):
        if not f.get("url") or not f.get("format_id"):
            continue
        # Lewati fragmen manifest-only (HLS/DASH pecahan) yang tidak bisa di-stream langsung.
        if f.get("protocol") in ("m3u8", "m3u8_native") and not f.get("url", "").endswith((".mp4", ".m4a")):
            continue
        label_parts = []
        if f.get("format_note"):
            label_parts.append(f["format_note"])
        elif f.get("height"):
            label_parts.append(f"{f['height']}p")
        if f.get("ext"):
            label_parts.append(f["ext"].upper())
        label = " · ".join(label_parts) or f.get("format_id", "file")
        candidates.append({
            "format_id": f["format_id"],
            "label": label,
            "url": f["url"],
            "ext": f.get("ext"),
            "filesize": f.get("filesize") or f.get("filesize_approx"),
        })
    # Ambil maksimum 6 pilihan representatif (biasanya kualitas tertinggi ada di akhir list yt-dlp).
    return candidates[-6:] if len(candidates) > 6 else candidates


@app.get("/api/download")
@limiter.limit(settings.rate_limit_download)
async def get_download_links(request: Request, url: str = Query(..., description="Link video/foto dari sosmed")):
    validated_url = validate_source_url(url)
    info = await _extract_info(validated_url)
    formats = _pick_formats(info)

    # Jangan ekspos link CDN asli (mudah expired & bisa dihotlink-block) —
    # bungkus jadi token internal yang diverifikasi ulang saat user benar-benar
    # menekan tombol unduh, lewat /api/stream.
    safe_formats = [
        {
            "label": f["label"],
            "url": f"/api/stream?token={make_stream_token(f['url'], f['format_id'])}",
            "ext": f.get("ext"),
        }
        for f in formats
    ]

    return {
        "title": info.get("title"),
        "thumbnail": info.get("thumbnail"),
        "platform": info.get("extractor_key"),
        "duration": info.get("duration_string"),
        "formats": safe_formats,
    }


@app.get("/api/stream")
@limiter.limit(settings.rate_limit_stream)
async def stream_download(request: Request, token: str = Query(...)):
    try:
        payload = verify_stream_token(token)
    except InvalidToken as e:
        raise HTTPException(status_code=400, detail=str(e))

    source_url = payload["u"]

    async def proxy():
        sent = 0
        async with httpx.AsyncClient(timeout=30, follow_redirects=True) as client:
            async with client.stream("GET", source_url) as resp:
                if resp.status_code >= 400:
                    raise HTTPException(status_code=502, detail="Sumber file tidak bisa diakses.")
                async for chunk in resp.aiter_bytes(chunk_size=64 * 1024):
                    sent += len(chunk)
                    if sent > settings.max_stream_bytes:
                        logger.warning("Stream dihentikan: melebihi batas ukuran maksimum.")
                        break
                    yield chunk

    return StreamingResponse(
        proxy(),
        media_type="application/octet-stream",
        headers={"Content-Disposition": "attachment"},
    )


@app.get("/")
def health():
    return {"status": "ok", "service": "re-downloader-api"}
