import Image from "next/image";
import Link from "next/link";
import { formatPostDate, posts } from "@/data/posts";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Journal",
  description: "Notes from the studio: weddings, portraits, film, and how we work.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <section className="page pt-16 pb-24 lg:pt-24 lg:pb-32">
      <p className="eyebrow">Journal</p>
      <h1 className="mt-4 mb-12 font-display text-display lg:mb-16">Notes from the studio.</h1>

      <ul className="grid gap-16 md:grid-cols-2 md:gap-x-8 lg:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug} className="reveal">
            <Link href={`/journal/${post.slug}`} className="group block">
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                placeholder="blur"
                sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 50vw, 100vw"
                className="aspect-[3/2] h-auto w-full object-cover transition-opacity duration-180 ease-out group-hover:opacity-85"
              />
              <p className="eyebrow mt-4">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </p>
              <h2 className="mt-2 font-display text-headline-sm">{post.title}</h2>
              <p className="mt-2 text-muted">{post.excerpt}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
