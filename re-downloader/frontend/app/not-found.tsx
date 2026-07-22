import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-sm text-accent dark:text-accent-light">404</p>
      <h1 className="mt-2 text-3xl font-black tracking-[-0.03em] sm:text-4xl">Halaman Tidak Ditemukan</h1>
      <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
        Link yang kamu buka mungkin salah ketik, sudah dipindahkan, atau tidak lagi tersedia.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="btn-primary">Kembali ke Beranda</Link>
        <Link href="/downloader" className="btn-secondary">Buka Downloader</Link>
      </div>
    </div>
  );
}
