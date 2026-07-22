import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/blog-data";
import { site } from "@/lib/site";
import AdSlot from "@/components/AdSlot";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt, publishedTime: post.date },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.fullName },
  };

  return (
    <article className="container-page py-14 sm:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/blog" className="font-mono text-xs text-muted hover:text-accent dark:hover:text-accent-light">← Kembali ke Blog</Link>

      <header className="mt-4">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
          <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}</time>
          <span>·</span>
          <span>{post.readTime} baca</span>
        </div>
        <h1 className="mt-2 text-3xl font-black tracking-[-0.03em] sm:text-4xl">{post.title}</h1>
      </header>

      <div className="prose-page mt-8">
        {post.content.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <AdSlot className="mt-10" label="Iklan" />

      <div className="mt-10 border-t border-line pt-6 dark:border-white/10">
        <Link href="/downloader" className="btn-primary">Coba Downloader</Link>
      </div>
    </article>
  );
}
