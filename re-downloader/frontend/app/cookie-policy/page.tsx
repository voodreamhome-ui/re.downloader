import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kebijakan Cookie",
  description: "Jenis cookie yang digunakan di re. downloader dan cara mengelolanya.",
  alternates: { canonical: "/cookie-policy" },
};

const cookieTypes = [
  { name: "Cookie fungsional", desc: "Menyimpan preferensi tema (terang/gelap) di localStorage browser kamu.", required: "Selalu aktif" },
  { name: "Cookie analitik", desc: "Google Analytics & Microsoft Clarity, membantu kami memahami penggunaan situs secara agregat & anonim.", required: "Dapat dinonaktifkan" },
  { name: "Cookie iklan", desc: "Google AdSense, digunakan untuk menayangkan iklan yang relevan.", required: "Dapat dinonaktifkan" },
];

export default function CookiePolicyPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="eyebrow mb-4 text-center">Legal</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Kebijakan Cookie</h1>

      <div className="prose-page mx-auto mt-10 max-w-2xl">
        <p>
          Kami menggunakan cookie dan teknologi serupa (localStorage) untuk menjalankan fitur dasar situs, menganalisis
          penggunaan, dan menampilkan iklan yang relevan.
        </p>

        <h2>Jenis cookie yang kami gunakan</h2>
        <div className="not-prose mt-4 space-y-3">
          {cookieTypes.map((c) => (
            <div key={c.name} className="rounded-2xl border border-line p-4 dark:border-white/10">
              <div className="flex items-center justify-between">
                <p className="font-bold">{c.name}</p>
                <span className="chip !py-1">{c.required}</span>
              </div>
              <p className="mt-1 text-sm text-muted">{c.desc}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-8">Mengelola cookie</h2>
        <p>
          Kamu dapat mengatur atau menghapus cookie melalui pengaturan browser. Untuk menonaktifkan personalisasi iklan
          Google, kunjungi{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Pengaturan Iklan Google</a>.
        </p>

        <p>Pertanyaan lebih lanjut: <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
      </div>
    </div>
  );
}
