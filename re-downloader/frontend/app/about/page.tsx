import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: "Kenapa kami membangun re. downloader dan prinsip yang kami pegang.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="eyebrow mb-4 text-center">Tentang Kami</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Alat Sederhana, Dibangun dengan Hati-hati</h1>

      <div className="prose-page mx-auto mt-10 max-w-2xl">
        <p>
          re. downloader lahir dari kebutuhan sederhana: menyimpan konten milik sendiri dari berbagai platform sosial
          media tanpa harus menginstal aplikasi yang mencurigakan atau melewati proses berbelit-belit.
        </p>
        <h2>Prinsip kami</h2>
        <ul>
          <li>Tidak meminta login akun sosial media pengguna.</li>
          <li>Tidak menyimpan riwayat link yang diproses lebih lama dari yang diperlukan untuk keperluan teknis (rate limiting &amp; keamanan).</li>
          <li>Iklan ditampilkan secukupnya, tanpa pop-up mengganggu atau redirect paksa.</li>
          <li>Transparan soal batasan hukum penggunaan konten hasil unduhan.</li>
        </ul>
        <h2>Tim</h2>
        <p>
          re. downloader dikelola oleh tim kecil yang fokus pada kecepatan, keamanan, dan pengalaman pengguna yang bersih.
          Kami terus memperbarui layanan mengikuti perubahan pada platform-platform sumber.
        </p>
      </div>
    </div>
  );
}
