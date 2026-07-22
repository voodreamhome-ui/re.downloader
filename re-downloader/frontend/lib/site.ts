export const site = {
  name: "re.",
  fullName: "re. downloader",
  tagline: "Simpan video, foto & audio dari sosial media",
  description:
    "re. downloader adalah alat gratis untuk mengambil link unduhan video, foto, dan audio dari Instagram, TikTok, YouTube, Facebook, dan X — tanpa aplikasi tambahan, cepat, dan aman.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://redownloader.com",
  apiBase: process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000",
  twitter: "@redownloader",
  ga: process.env.NEXT_PUBLIC_GA_ID || "",
  gtm: process.env.NEXT_PUBLIC_GTM_ID || "",
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  supportEmail: "halo@redownloader.com",
  dmcaEmail: "dmca@redownloader.com",
};

export const platforms = [
  { name: "Instagram", match: ["instagram.com"] },
  { name: "TikTok", match: ["tiktok.com"] },
  { name: "YouTube", match: ["youtube.com", "youtu.be"] },
  { name: "Facebook", match: ["facebook.com", "fb.watch"] },
  { name: "X / Twitter", match: ["twitter.com", "x.com"] },
];

export const navLinks = [
  { href: "/downloader", label: "Downloader" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "Tentang" },
  { href: "/contact", label: "Kontak" },
];

export const footerLinks = [
  { href: "/privacy-policy", label: "Kebijakan Privasi" },
  { href: "/terms", label: "Syarat & Ketentuan" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/cookie-policy", label: "Kebijakan Cookie" },
  { href: "/dmca", label: "DMCA" },
];
