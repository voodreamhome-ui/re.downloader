import os
from functools import lru_cache


class Settings:
    """Central config, semua dibaca dari environment variable (lihat .env.example)."""

    # Origin frontend yang diizinkan memanggil API ini, dipisah koma.
    # Contoh: "https://redownloader.com,https://re-downloader.vercel.app"
    cors_origins: list[str] = [
        o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",") if o.strip()
    ]

    # Kunci rahasia untuk menandatangani token stream (WAJIB diganti di production).
    secret_key: str = os.getenv("SECRET_KEY", "dev-only-change-me-in-production")

    # Berapa lama token /api/stream berlaku (detik).
    stream_token_ttl: int = int(os.getenv("STREAM_TOKEN_TTL", "900"))  # 15 menit

    # Rate limit (lihat app/main.py untuk penerapannya).
    rate_limit_download: str = os.getenv("RATE_LIMIT_DOWNLOAD", "8/minute")
    rate_limit_stream: str = os.getenv("RATE_LIMIT_STREAM", "20/minute")

    # Timeout untuk proses ekstraksi yt-dlp (detik).
    extract_timeout: int = int(os.getenv("EXTRACT_TIMEOUT", "20"))

    # Maksimum ukuran file yang diizinkan untuk di-proxy (bytes). Default 500MB.
    max_stream_bytes: int = int(os.getenv("MAX_STREAM_BYTES", str(500 * 1024 * 1024)))

    environment: str = os.getenv("ENVIRONMENT", "development")


@lru_cache
def get_settings() -> Settings:
    return Settings()
