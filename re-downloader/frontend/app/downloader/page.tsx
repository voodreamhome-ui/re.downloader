import type { Metadata } from "next";
import DownloaderForm from "@/components/DownloaderForm";
import AdSlot from "@/components/AdSlot";
import { platforms } from "@/lib/site";

export const metadata: Metadata = {
  title: "Downloader — Unduh Video, Foto & Audio",
  description: "Tempel link Instagram, TikTok, YouTube, Facebook, atau X dan dapatkan link unduhan video, foto, atau audio dalam hitungan detik.",
  alternates: { canonical: "/downloader" },
};

export default function DownloaderPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <section className="text-center">
        <p className="eyebrow mb-4">Downloader</p>
        <h1 className="text-3xl font-black tracking-[-0.03em] sm:text-5xl">Tempel Link, Unduh Isinya</h1>
        <p className="mx-auto mt-4 max-w-lg text-[15px] leading-7 text-ink/70 dark:text-paper/70">
          Mendukung {platforms.map((p) => p.name).join(", ")}. Cukup tempel link di bawah ini.
        </p>
      </section>

      <DownloaderForm />

      <AdSlot className="mt-10" label="Iklan" />

      <section className="prose-page mt-16">
        <h2>Format apa saja yang didukung?</h2>
        <p>
          Tergantung platform dan konten, re. downloader akan menampilkan pilihan format yang tersedia — misalnya video
          resolusi berbeda, foto tunggal atau album, dan audio (MP3) bila konten berupa musik atau suara. Pilihan yang
          muncul mengikuti apa yang disediakan langsung oleh platform sumber.
        </p>
        <h2>Kenapa link kadang gagal diproses?</h2>
        <p>
          Beberapa kemungkinan: akun/konten bersifat privat, link sudah dihapus, platform mengubah struktur mereka, atau
          konten dibatasi wilayah. Coba salin ulang link langsung dari aplikasi resmi platform tersebut.
        </p>
      </section>
    </div>
  );
}
