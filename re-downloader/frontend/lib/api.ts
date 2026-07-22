import { site } from "./site";

export type DownloadFormat = {
  label: string;
  url: string;
  ext?: string;
  quality?: string;
};

export type DownloadResult = {
  title: string;
  thumbnail: string;
  platform: string;
  duration?: string;
  formats: DownloadFormat[];
};

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

/**
 * Memanggil backend FastAPI untuk mengambil metadata & link unduhan.
 * Backend yang menangani validasi domain, rate limit, dan proxy file asli
 * (lihat backend/app/main.py) — frontend hanya konsumen API.
 */
export async function fetchDownload(url: string, signal?: AbortSignal): Promise<DownloadResult> {
  const res = await fetch(`${site.apiBase}/api/download?url=${encodeURIComponent(url)}`, {
    method: "GET",
    signal,
  });

  if (!res.ok) {
    let detail = "Gagal memproses link. Coba lagi beberapa saat lagi.";
    try {
      const body = await res.json();
      if (body?.detail) detail = body.detail;
    } catch {
      /* ignore parse error, use default message */
    }
    throw new ApiError(detail, res.status);
  }

  return res.json();
}
