import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi tim re. downloader untuk pertanyaan, laporan bug, atau kerja sama.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="eyebrow mb-4 text-center">Kontak</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Ada Pertanyaan?</h1>
      <p className="mx-auto mt-4 max-w-lg text-center text-[15px] leading-7 text-ink/70 dark:text-paper/70">
        Kirim email dan kami akan membalas secepatnya, biasanya dalam 1–2 hari kerja.
      </p>

      <div className="card mx-auto mt-10 max-w-md p-6 text-center">
        <p className="eyebrow">Email umum</p>
        <a href={`mailto:${site.supportEmail}`} className="mt-1 block text-lg font-semibold text-accent dark:text-accent-light">
          {site.supportEmail}
        </a>

        <p className="eyebrow mt-6">Laporan hak cipta (DMCA)</p>
        <a href={`mailto:${site.dmcaEmail}`} className="mt-1 block text-lg font-semibold text-accent dark:text-accent-light">
          {site.dmcaEmail}
        </a>
      </div>
    </div>
  );
}
