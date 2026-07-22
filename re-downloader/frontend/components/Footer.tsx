import Link from "next/link";
import { footerLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line dark:border-white/10">
      <div className="container-wide grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <div className="text-lg font-bold tracking-tight">
            re.<span className="text-accent dark:text-accent-light">downloader</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-6 text-muted">{site.description}</p>
        </div>

        <div>
          <p className="eyebrow">Navigasi</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/downloader" className="hover:text-accent dark:hover:text-accent-light">Downloader</Link></li>
            <li><Link href="/blog" className="hover:text-accent dark:hover:text-accent-light">Blog</Link></li>
            <li><Link href="/faq" className="hover:text-accent dark:hover:text-accent-light">FAQ</Link></li>
            <li><Link href="/about" className="hover:text-accent dark:hover:text-accent-light">Tentang Kami</Link></li>
            <li><Link href="/contact" className="hover:text-accent dark:hover:text-accent-light">Kontak</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent dark:hover:text-accent-light">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6 dark:border-white/10">
        <div className="container-wide flex flex-col items-center justify-between gap-2 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} re. downloader. Seluruh hak cipta konten pihak ketiga tetap milik pemiliknya masing-masing.</p>
          <p>Dibuat untuk penggunaan pribadi & konten yang berizin.</p>
        </div>
      </div>
    </footer>
  );
}
