import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: "Ketentuan penggunaan layanan re. downloader.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="eyebrow mb-4 text-center">Legal</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Syarat &amp; Ketentuan</h1>
      <p className="mt-3 text-center font-mono text-xs text-muted">Terakhir diperbarui: 1 Juli 2026</p>

      <div className="prose-page mx-auto mt-10 max-w-2xl">
        <p>
          Dengan menggunakan {site.fullName}, kamu menyetujui syarat dan ketentuan berikut. Bila tidak setuju, mohon
          untuk tidak menggunakan layanan ini.
        </p>

        <h2>1. Deskripsi layanan</h2>
        <p>
          {site.fullName} adalah alat bantu teknis yang membantu pengguna menemukan link unduhan dari konten publik yang
          tersedia di platform sosial media pihak ketiga, berdasarkan URL yang dimasukkan pengguna sendiri.
        </p>

        <h2>2. Penggunaan yang diizinkan</h2>
        <ul>
          <li>Mengunduh konten milik sendiri.</li>
          <li>Mengunduh konten yang secara eksplisit berlisensi bebas digunakan (mis. Creative Commons, domain publik).</li>
          <li>Mengunduh konten dengan izin eksplisit dari pemilik hak cipta.</li>
        </ul>

        <h2>3. Penggunaan yang dilarang</h2>
        <ul>
          <li>Mengunduh dan mendistribusikan ulang, memonetisasi, atau mengklaim kepemilikan konten milik orang lain tanpa izin.</li>
          <li>Menggunakan layanan untuk aktivitas yang melanggar hukum yang berlaku.</li>
          <li>Menyalahgunakan layanan (mis. automasi berlebihan, scraping massal) yang membebani infrastruktur kami.</li>
        </ul>

        <h2>4. Tanggung jawab pengguna</h2>
        <p>
          Kamu sepenuhnya bertanggung jawab atas bagaimana konten hasil unduhan digunakan. {site.fullName} tidak
          menghosting, menyimpan, atau mendistribusikan ulang konten dari platform sumber — kami hanya membantu
          menampilkan link yang disediakan oleh platform tersebut.
        </p>

        <h2>5. Batasan tanggung jawab</h2>
        <p>
          Layanan disediakan &ldquo;sebagaimana adanya&rdquo; tanpa jaminan apa pun. Kami tidak bertanggung jawab atas kerugian yang
          timbul dari penggunaan layanan, termasuk namun tidak terbatas pada pelanggaran hak cipta oleh pengguna.
        </p>

        <h2>6. Perubahan layanan</h2>
        <p>Kami berhak mengubah, menghentikan sementara, atau menghentikan fitur layanan kapan saja tanpa pemberitahuan sebelumnya.</p>

        <h2>7. Hukum yang berlaku</h2>
        <p>Ketentuan ini tunduk pada hukum yang berlaku di yurisdiksi tempat operator layanan terdaftar.</p>

        <h2>8. Kontak</h2>
        <p>Pertanyaan seputar ketentuan ini dapat dikirim ke <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
      </div>
    </div>
  );
}
