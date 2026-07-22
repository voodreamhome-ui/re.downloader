import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog-data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Panduan, tips, dan penjelasan seputar mengunduh konten dari media sosial secara aman dan bertanggung jawab.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="container-page py-14 sm:py-20">
      <p className="eyebrow mb-4 text-center">Blog</p>
      <h1 className="text-center text-3xl font-black tracking-[-0.03em] sm:text-5xl">Panduan &amp; Tips</h1>
      <p className="mx-auto mt-4 max-w-lg text-center text-[15px] leading-7 text-ink/70 dark:text-paper/70">
        Cara menyimpan konten dari sosial media dengan aman, dan penjelasan seputar hak cipta.
      </p>

      <div className="mt-12 space-y-4">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="card block p-6 transition hover:border-accent/40 dark:hover:border-accent-light/30">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
              <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</time>
              <span>·</span>
              <span>{post.readTime} baca</span>
            </div>
            <h2 className="mt-2 text-xl font-bold">{post.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{post.excerpt}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
