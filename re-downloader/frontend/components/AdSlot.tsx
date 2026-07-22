import { site } from "@/lib/site";

/**
 * Placeholder slot iklan Google AdSense.
 * Setelah akun AdSense disetujui, ganti `data-ad-slot` dengan ID slot asli
 * dan pastikan NEXT_PUBLIC_ADSENSE_CLIENT sudah diisi di .env.
 * Selama belum ada client ID, komponen ini merender placeholder netral
 * agar layout tidak "loncat" (CLS) saat iklan asli dipasang nanti.
 */
export default function AdSlot({
  slot = "0000000000",
  format = "auto",
  label = "Iklan",
  className = "",
}: {
  slot?: string;
  format?: string;
  label?: string;
  className?: string;
}) {
  if (!site.adsenseClient) {
    return (
      <div
        className={`flex min-h-[100px] w-full items-center justify-center rounded-2xl border border-dashed border-line text-xs text-muted dark:border-white/15 ${className}`}
        aria-hidden="true"
      >
        {label} · slot AdSense belum aktif
      </div>
    );
  }

  return (
    <div className={className}>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={site.adsenseClient}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
