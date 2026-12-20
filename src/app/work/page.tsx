import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { ClosingCta } from "@/components/ClosingCta";
import { categoryLabel, formatProjectDate, galleryItems, projects } from "@/data/projects";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Work",
  description: "Selected weddings, portraits and brand films photographed and filmed across Sri Lanka by Momento.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <section className="page pt-16 pb-16 lg:pt-24 lg:pb-24">
        <p className="eyebrow">Work</p>
        <h1 className="mt-4 mb-12 max-w-4xl font-display text-display text-balance lg:mb-16">
          Weddings, portraits and brand films from across Sri Lanka.
        </h1>
        <Gallery items={galleryItems} />
      </section>

      <section aria-labelledby="projects-title" className="page border-t border-divider py-16 lg:py-24">
        <h2 id="projects-title" className="eyebrow mb-8">
          All projects
        </h2>
        <ul className="divide-y divide-divider border-y border-divider">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="link grid gap-1 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <span className="font-display text-headline-sm md:col-span-6">{p.title}</span>
                <span className="eyebrow md:col-span-3">
                  {categoryLabel[p.category]} · {p.location}
                </span>
                <span className="eyebrow md:col-span-3 md:text-right">{formatProjectDate(p.date)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
