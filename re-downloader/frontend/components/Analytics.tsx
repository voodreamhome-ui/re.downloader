import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Semua script pihak ketiga (Analytics, Tag Manager, Clarity, AdSense) hidup
 * di satu tempat dan hanya di-render jika ID environment variable-nya diisi.
 * Ini menjaga performa saat placeholder belum diaktifkan (Lighthouse tetap bersih)
 * dan memudahkan audit privasi (semua tracking terlihat di satu file).
 */
export default function Analytics() {
  return (
    <>
      {/* Google Tag Manager */}
      {site.gtm && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${site.gtm}');`}
        </Script>
      )}

      {/* Google Analytics 4 */}
      {site.ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${site.ga}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {/* Microsoft Clarity */}
      {site.clarityId && (
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${site.clarityId}");`}
        </Script>
      )}

      {/* Google AdSense */}
      {site.adsenseClient && (
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
