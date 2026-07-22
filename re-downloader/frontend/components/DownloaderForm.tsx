"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ApiError, DownloadResult, fetchDownload } from "@/lib/api";
import { platforms } from "@/lib/site";
import ResultSkeleton from "./ResultSkeleton";

function detectPlatform(url: string) {
  const u = url.toLowerCase();
  const found = platforms.find((p) => p.match.some((m) => u.includes(m)));
  return found?.name ?? null;
}

export default function DownloaderForm() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<DownloadResult | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);

    const trimmed = url.trim();
    if (!trimmed) {
      setError("Masukkan link terlebih dahulu.");
      return;
    }
    try {
      // eslint-disable-next-line no-new
      new URL(trimmed);
    } catch {
      setError("Format link tidak valid.");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    try {
      const data = await fetchDownload(trimmed, controller.signal);
      setResult(data);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.status === 429 ? "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi." : err.message);
      } else if ((err as Error).name !== "AbortError") {
        setError("Gagal memproses link. Coba lagi.");
      }
    } finally {
      setLoading(false);
    }
  }

  const detected = url ? detectPlatform(url) : null;

  return (
    <section className="card mt-12 p-6 sm:p-8" aria-label="Form downloader">
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row" noValidate>
        <label className="sr-only" htmlFor="urlInput">Tempel link video, foto, atau audio</label>
        <input
          id="urlInput"
          type="url"
          inputMode="url"
          autoComplete="off"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Tempel link video/foto di sini..."
          className="min-w-0 flex-1 rounded-full border border-line bg-paper px-5 py-3.5 text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent-light/50 dark:border-white/15 dark:bg-black/30 dark:text-white dark:focus:border-accent-light"
          aria-describedby="formMessage"
        />
        <button type="submit" disabled={loading} className="btn-primary !px-7">
          {loading ? "Memproses…" : "Proses Link"}
        </button>
      </form>

      <div className="mt-3 flex items-center gap-2 min-h-5 font-mono text-xs">
        {detected && !loading && !result && (
          <span className="chip !py-1 text-accent dark:text-accent-light">Terdeteksi: {detected}</span>
        )}
      </div>

      <p id="formMessage" role="alert" className="mt-1 min-h-5 text-sm text-rose-600 dark:text-rose-400">
        {error}
      </p>

      {loading && <ResultSkeleton />}

      {result && !loading && (
        <div className="mt-6 animate-fadeUp rounded-2xl border border-line bg-paper p-5 dark:border-white/10 dark:bg-black/30">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            {result.thumbnail ? (
              <Image
                src={result.thumbnail}
                alt={result.title || "Thumbnail konten"}
                width={128}
                height={128}
                unoptimized
                className="h-32 w-32 flex-none rounded-xl bg-[#dad6c9] object-cover dark:bg-white/10"
              />
            ) : (
              <div className="h-32 w-32 flex-none rounded-xl bg-[#dad6c9] dark:bg-white/10" />
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate font-bold">{result.title || "Tanpa judul"}</p>
              <p className="mt-1 font-mono text-xs text-muted">{result.platform}{result.duration ? ` · ${result.duration}` : ""}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {result.formats.length === 0 && (
                  <p className="text-sm text-muted">Tidak ada format yang tersedia untuk link ini.</p>
                )}
                {result.formats.map((f, i) => (
                  <a
                    key={i}
                    href={f.url}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold transition hover:border-accent hover:bg-accent-light/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-accent-light dark:hover:bg-accent-light/10"
                  >
                    {f.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
