import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Pertanyaan yang sering diajukan seputar re. downloader.",
  alternates: { canonical: "/faq" },
};

const faqs = [
  { q: "Apakah re. downloader gratis?", a: "Ya, sepenuhnya gratis untuk digunakan. Kami membiayai layanan ini melalui iklan yang ditampilkan secara wajar dan tidak mengganggu." },
  { q: "Apakah saya perlu membuat akun?", a: "Tidak. Cukup tempel link dan langsung dapatkan hasilnya, tanpa registrasi." },
  { q: "Platform apa saja yang didukung?", a: "Saat ini kami mendukung Instagram, TikTok, YouTube, Facebook, dan X (Twitter). Dukungan platform lain dapat ditambahkan di masa depan." },
  { q: "Apakah aman digunakan?", a: "Kami tidak meminta login akun sosial media kamu, tidak menyimpan link yang kamu proses, dan seluruh komunikasi dienkripsi (HTTPS)." },
  { q: "Kenapa link saya gagal diproses?", a: "Kemungkinan konten bersifat privat, sudah dihapus, dibatasi wilayah, atau platform baru saja mengubah struktur mereka. Coba salin ulang link langsung dari aplikasi resmi." },
  { q: "Apakah legal mengunduh video dari sosial media?", a: "Tergantung penggunaannya. Mengunduh konten milik sendiri umumnya aman; membagikan ulang karya orang lain tanpa izin bisa melanggar hak cipta. Lihat halaman Disclaimer dan Terms untuk detail." },
  { q: "Apakah kualitas video/audio berkurang?", a: "Tidak — kami menyediakan link ke format asli yang tersedia dari platform sumber, tanpa kompresi tambahan dari sisi kami." },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="container-page py-14 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="eyebrow mb-4 text-center">FAQ</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Pertanyaan Umum</h1>

      <div className="prose-page mt-12 divide-y divide-line dark:divide-white/10">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-semibold marker:content-none">
              {f.q}
              <span className="ml-4 shrink-0 font-mono text-accent transition group-open:rotate-45 dark:text-accent-light">+</span>
            </summary>
            <p className="mt-2">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
