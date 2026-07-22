import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Bagaimana re. downloader mengumpulkan, menggunakan, dan melindungi data pengguna.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="eyebrow mb-4 text-center">Legal</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Kebijakan Privasi</h1>
      <p className="mt-3 text-center font-mono text-xs text-muted">Terakhir diperbarui: 1 Juli 2026</p>

      <div className="prose-page mx-auto mt-10 max-w-2xl">
        <p>
          Kebijakan Privasi ini menjelaskan bagaimana {site.fullName} (&ldquo;kami&rdquo;) mengumpulkan, menggunakan, dan melindungi
          informasi saat kamu menggunakan situs ini.
        </p>

        <h2>1. Data yang kami kumpulkan</h2>
        <ul>
          <li><strong>Link yang kamu masukkan</strong> — diproses sementara untuk mengambil metadata & link unduhan, tidak disimpan permanen.</li>
          <li><strong>Data teknis otomatis</strong> — alamat IP, jenis browser, dan perangkat, digunakan untuk keamanan dan pembatasan rate limit.</li>
          <li><strong>Cookie & penyimpanan lokal</strong> — untuk preferensi tema (terang/gelap) dan analitik. Lihat Kebijakan Cookie.</li>
        </ul>

        <h2>2. Bagaimana kami menggunakan data</h2>
        <p>
          Data teknis digunakan untuk menjaga stabilitas layanan, mencegah penyalahgunaan (misalnya rate limiting per IP),
          dan meningkatkan pengalaman pengguna melalui analitik agregat (Google Analytics, Microsoft Clarity).
        </p>

        <h2>3. Pihak ketiga</h2>
        <p>
          Kami menggunakan layanan pihak ketiga berikut: Google Analytics, Google Tag Manager, Google AdSense, dan
          Microsoft Clarity. Masing-masing memiliki kebijakan privasi sendiri yang mengatur bagaimana mereka memproses data.
        </p>

        <h2>4. Iklan (Google AdSense)</h2>
        <p>
          Situs ini dapat menampilkan iklan melalui Google AdSense. Google dan mitranya dapat menggunakan cookie untuk
          menayangkan iklan berdasarkan kunjungan kamu ke situs ini dan situs lain. Kamu dapat menonaktifkan iklan
          personalisasi melalui{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Pengaturan Iklan Google</a>.
        </p>

        <h2>5. Keamanan data</h2>
        <p>Seluruh komunikasi antara browser kamu dan server kami dienkripsi menggunakan HTTPS.</p>

        <h2>6. Hak pengguna</h2>
        <p>
          Kamu berhak meminta informasi mengenai data yang kami proses terkait dirimu, dan meminta penghapusan bila
          memungkinkan, dengan menghubungi kami di{" "}
          <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.
        </p>

        <h2>7. Perubahan kebijakan</h2>
        <p>Kami dapat memperbarui kebijakan ini sewaktu-waktu. Perubahan signifikan akan diinformasikan di halaman ini.</p>
      </div>
    </div>
  );
}
