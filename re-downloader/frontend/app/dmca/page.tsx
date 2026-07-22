import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "DMCA",
  description: "Prosedur pengajuan klaim hak cipta (DMCA takedown) untuk re. downloader.",
  alternates: { canonical: "/dmca" },
};

export default function DmcaPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="eyebrow mb-4 text-center">Legal</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Kebijakan DMCA</h1>

      <div className="prose-page mx-auto mt-10 max-w-2xl">
        <p>
          {site.fullName} menghormati hak kekayaan intelektual pihak lain. Kami tidak menghosting konten pihak ketiga —
          layanan kami hanya menampilkan link yang disediakan langsung oleh server platform sumber berdasarkan URL yang
          dimasukkan pengguna. Meski demikian, bila kamu adalah pemegang hak cipta dan yakin layanan kami digunakan
          untuk memfasilitasi pelanggaran terhadap karyamu, kamu dapat mengajukan pemberitahuan.
        </p>

        <h2>Cara mengajukan pemberitahuan</h2>
        <p>Kirim email ke <a href={`mailto:${site.dmcaEmail}`}>{site.dmcaEmail}</a> dengan menyertakan:</p>
        <ul>
          <li>Identifikasi karya berhak cipta yang diklaim dilanggar.</li>
          <li>URL atau lokasi spesifik di situs kami yang dianggap terkait pelanggaran tersebut.</li>
          <li>Informasi kontak kamu (nama, alamat, nomor telepon, email).</li>
          <li>Pernyataan bahwa kamu memiliki itikad baik bahwa penggunaan tersebut tidak diizinkan oleh pemegang hak cipta.</li>
          <li>Pernyataan bahwa informasi dalam pemberitahuan akurat, dan di bawah sumpah bahwa kamu berwenang bertindak atas nama pemegang hak cipta.</li>
          <li>Tanda tangan fisik atau elektronik dari pemegang hak atau perwakilannya.</li>
        </ul>

        <h2>Tindak lanjut</h2>
        <p>
          Setelah menerima pemberitahuan yang valid, kami akan meninjau dan mengambil tindakan yang sesuai, sesuai
          dengan cakupan teknis layanan kami.
        </p>

        <h2>Counter-notice</h2>
        <p>
          Bila kamu merasa kontenmu ditandai secara keliru, kamu dapat mengirimkan sanggahan (counter-notice) ke alamat
          email yang sama, disertai penjelasan yang relevan.
        </p>
      </div>
    </div>
  );
}
