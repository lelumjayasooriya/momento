import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { formatPostDate, getPost, posts } from "@/data/posts";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMeta({ title: post.title, description: post.excerpt, path: `/journal/${post.slug}`, image: post.cover.src });
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <article className="pt-16 pb-24 lg:pt-24 lg:pb-32">
      <header className="page">
        <Link href="/journal" className="eyebrow link">
          ← Journal
        </Link>
        <h1 className="mt-8 max-w-4xl font-display text-display text-balance">{post.title}</h1>
        <p className="eyebrow mt-6">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </p>
      </header>

      <div className="page my-12 lg:my-16">
        <Image
          src={post.cover.src}
          alt={post.cover.alt}
          placeholder="blur"
          preload
          sizes="(min-width: 90rem) 1312px, 100vw"
          className="h-auto w-full"
        />
      </div>

      <div className="page">
        <div className="mx-auto flex max-w-2xl flex-col gap-6 text-body-lg text-pretty">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          datePublished: post.date,
          image: new URL(post.cover.src.src, site.url).href,
          author: { "@type": "Organization", name: site.name },
        }}
      />
    </article>
  );
}
