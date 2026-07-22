import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2 text-xl font-bold tracking-tight" aria-label="re. downloader — beranda">
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 text-accent transition-transform duration-700 ease-out group-hover:rotate-[220deg] dark:text-accent-light"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 12a9 9 0 1 1 3.2 6.9M3 12V6M3 12h6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        re.<span className="text-accent dark:text-accent-light">downloader</span>
      </span>
    </Link>
  );
}
