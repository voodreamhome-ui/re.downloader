import Link from "next/link";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { navLinks } from "@/lib/site";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md dark:border-white/[.08] dark:bg-ink/80">
      <div className="container-wide flex items-center justify-between py-4">
        <Logo />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink/80 transition hover:bg-black/[.05] hover:text-ink dark:text-paper/80 dark:hover:bg-white/[.08] dark:hover:text-paper"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/downloader" className="hidden btn-primary !px-5 !py-2.5 text-sm sm:inline-flex">
            Mulai Unduh
          </Link>
          <ThemeToggle />
          <details className="relative md:hidden">
            <summary
              className="flex h-10 w-10 list-none items-center justify-center rounded-full border border-black/10 dark:border-white/15"
              aria-label="Buka menu"
            >
              <span aria-hidden="true">☰</span>
            </summary>
            <nav className="absolute right-0 mt-2 w-48 rounded-2xl border border-line bg-paper p-2 shadow-xl dark:border-white/10 dark:bg-ink" aria-label="Navigasi mobile">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl px-3 py-2 text-sm font-medium hover:bg-black/[.05] dark:hover:bg-white/[.08]">
                  {l.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
