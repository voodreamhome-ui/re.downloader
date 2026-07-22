import Link from "next/link";
import DownloaderForm from "@/components/DownloaderForm";
import AdSlot from "@/components/AdSlot";
import { platforms } from "@/lib/site";

const steps = [
  { n: "01", title: "Salin link", desc: "Buka konten di Instagram, TikTok, YouTube, Facebook, atau X, lalu salin (copy) link-nya." },
  { n: "02", title: "Tempel di sini", desc: "Tempel link ke kolom di atas, lalu klik “Proses Link”." },
  { n: "03", title: "Pilih & unduh", desc: "Pilih format yang tersedia (video, foto, atau audio) dan simpan ke perangkatmu." },
];

const features = [
  { title: "Tanpa watermark", desc: "Unduh video dalam kualitas asli, tanpa logo tambahan bila platform mengizinkan." },
  { title: "Tanpa aplikasi", desc: "Semua proses lewat browser — tidak perlu install apa pun." },
  { title: "Cepat & ringan", desc: "Antarmuka minimal, respons instan, tanpa iklan yang mengganggu proses unduh." },
  { title: "Lintas platform", desc: "Bekerja di HP maupun desktop, mendukung banyak platform sosial media." },
];

export default function HomePage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <section className="text-center">
        <p className="eyebrow mb-4">All-in-one social downloader</p>
        <h1 className="text-4xl font-black leading-[1.05] tracking-[-0.03em] sm:text-6xl">
          Simpan Video, Foto
          <br />
          &amp; Audio dari <em className="not-italic text-accent dark:text-accent-light">Sosmed</em>
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-[15px] leading-7 text-ink/70 dark:text-paper/70">
          Tempel link dari Instagram, TikTok, YouTube, Facebook, atau X — kami siapkan link unduhannya, tanpa aplikasi tambahan.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {platforms.map((p) => (
            <span key={p.name} className="chip">{p.name}</span>
          ))}
        </div>
      </section>

      <DownloaderForm />

      <div className="mt-6 rounded-2xl border border-accent-light/40 bg-accent-light/15 p-4 text-sm leading-6 text-[#3f5326] dark:border-accent-light/25 dark:bg-accent-light/10 dark:text-[#d3e6b0]">
        <p className="font-semibold text-accent dark:text-accent-light">Gunakan secara bertanggung jawab</p>
        <p className="mt-1">
          Unduh dan gunakan hanya konten milik sendiri atau yang kamu punya izin untuk mengunduhnya. Lihat{" "}
          <Link href="/disclaimer" className="underline decoration-accent/40 underline-offset-2 hover:decoration-accent">Disclaimer</Link> dan{" "}
          <Link href="/terms" className="underline decoration-accent/40 underline-offset-2 hover:decoration-accent">Syarat & Ketentuan</Link> kami.
        </p>
      </div>

      <AdSlot className="mt-10" label="Iklan" />

      <section className="mt-20">
        <p className="eyebrow text-center">Cara kerja</p>
        <h2 className="mt-2 text-center text-2xl font-bold tracking-tight sm:text-3xl">Tiga langkah, selesai</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="card p-5">
              <span className="font-mono text-xs text-accent dark:text-accent-light">{s.n}</span>
              <h3 className="mt-2 font-bold">{s.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <p className="eyebrow text-center">Kenapa re.</p>
        <h2 className="mt-2 text-center text-2xl font-bold tracking-tight sm:text-3xl">Dibuat untuk cepat dipakai</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-line p-5 dark:border-white/10">
              <h3 className="font-bold">{f.title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Siap coba sekarang?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">Tidak perlu daftar akun. Tempel link, dan link unduhan siap dalam hitungan detik.</p>
        <Link href="/downloader" className="btn-primary mt-6">Buka Downloader</Link>
      </section>
    </div>
  );
}
