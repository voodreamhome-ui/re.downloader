import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Batasan tanggung jawab penggunaan re. downloader.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="eyebrow mb-4 text-center">Legal</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Disclaimer</h1>

      <div className="prose-page mx-auto mt-10 max-w-2xl">
        <p>
          {site.fullName} adalah alat bantu teknis yang independen dan <strong>tidak berafiliasi, disponsori, atau
          didukung</strong> oleh Instagram, TikTok, YouTube, Meta, Facebook, X Corp, atau platform sosial media lainnya
          yang disebutkan di situs ini. Seluruh merek dagang adalah milik pemiliknya masing-masing.
        </p>

        <h2>Tanggung jawab konten</h2>
        <p>
          Kami tidak menghosting, menyimpan, atau memiliki hak atas konten apa pun yang dapat diakses melalui layanan
          ini. Seluruh konten tetap menjadi milik pembuat/pemegang hak cipta aslinya di platform sumber. Kami hanya
          menyediakan alat untuk menemukan link unduhan langsung dari server platform tersebut, berdasarkan URL yang
          dimasukkan pengguna.
        </p>

        <h2>Penggunaan atas risiko sendiri</h2>
        <p>
          Penggunaan layanan ini sepenuhnya menjadi tanggung jawab pengguna. Pastikan kamu memiliki hak atau izin yang
          sesuai sebelum mengunduh konten apa pun. Kami tidak bertanggung jawab atas pelanggaran hak cipta, pelanggaran
          Ketentuan Layanan platform pihak ketiga, atau kerugian lain yang timbul dari penggunaan layanan ini.
        </p>

        <h2>Ketersediaan layanan</h2>
        <p>
          Karena bergantung pada perubahan struktur platform pihak ketiga, fitur atau platform tertentu dapat berhenti
          berfungsi sewaktu-waktu tanpa pemberitahuan sebelumnya.
        </p>

        <p>Pertanyaan lebih lanjut dapat dikirim ke <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>.</p>
      </div>
    </div>
  );
}
