import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FilmPlayer } from "@/components/FilmPlayer";
import { JsonLd } from "@/components/JsonLd";
import { categoryLabel, formatProjectDate, projects, type ImageWidth } from "@/data/projects";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

// Grid placement and the matching `sizes` hint for each image width in the sequence.
const widths: Record<ImageWidth, { className: string; sizes: string }> = {
  full: { className: "col-span-12", sizes: "(min-width: 90rem) 1312px, 100vw" },
  wide: { className: "col-span-12 lg:col-span-10 lg:col-start-2", sizes: "(min-width: 64rem) 80vw, 100vw" },
  half: { className: "col-span-12 md:col-span-6", sizes: "(min-width: 48rem) 50vw, 100vw" },
  narrow: {
    className: "col-span-10 col-start-2 md:col-span-6 md:col-start-4 lg:col-span-4 lg:col-start-5",
    sizes: "(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 85vw",
  },
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return pageMeta({
    title: project.title,
    description: `${categoryLabel[project.category]} in ${project.location}. ${project.story.split(". ")[0]}.`,
    path: `/work/${project.slug}`,
    image: project.cover.src,
  });
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const allImages = [project.cover, ...project.images];

  return (
    <article>
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        placeholder="blur"
        preload
        sizes="100vw"
        className="h-[60svh] w-full object-cover lg:h-[85svh]"
      />

      <header className="page grid gap-12 py-16 lg:grid-cols-12 lg:gap-x-8 lg:py-24">
        <div className="lg:col-span-7">
          <p className="eyebrow">{categoryLabel[project.category]}</p>
          <h1 className="mt-4 font-display text-display text-balance">{project.title}</h1>
        </div>
        <dl className="grid grid-cols-3 gap-4 border-t border-divider pt-4 lg:col-span-4 lg:col-start-9 lg:grid-cols-1 lg:self-end">
          {[
            ["Client", project.client],
            ["Location", project.location],
            ["Date", formatProjectDate(project.date)],
          ].map(([term, value]) => (
            <div key={term}>
              <dt className="eyebrow">{term}</dt>
              <dd className="mt-1">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="font-display text-headline-sm text-pretty lg:col-span-6 lg:col-start-4">{project.story}</p>
      </header>

      {project.video && (
        <div className="page mb-8 lg:mb-16">
          <FilmPlayer src={project.video} title={project.title} poster={project.cover} />
        </div>
      )}

      <div className="page grid grid-cols-12 gap-x-4 gap-y-8 md:gap-x-8 lg:gap-y-16">
        {project.images.map((image) => {
          const w = widths[image.width ?? "full"];
          return (
            <Image
              key={image.src.src}
              src={image.src}
              alt={image.alt}
              placeholder="blur"
              sizes={w.sizes}
              className={`reveal h-auto w-full self-start ${w.className}`}
            />
          );
        })}
      </div>

      <nav aria-label="More projects" className="page mt-24 grid grid-cols-2 gap-8 border-t border-divider py-8 lg:py-12">
        <Link href={`/work/${prev.slug}`} className="link">
          <span className="eyebrow block">Previous project</span>
          <span className="mt-2 block font-display text-headline-sm">← {prev.title}</span>
        </Link>
        <Link href={`/work/${next.slug}`} className="link text-right">
          <span className="eyebrow block">Next project</span>
          <span className="mt-2 block font-display text-headline-sm">{next.title} →</span>
        </Link>
      </nav>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": allImages.map((image) => ({
            "@type": "ImageObject",
            contentUrl: new URL(image.src.src, site.url).href,
            description: image.alt,
            width: image.src.width,
            height: image.src.height,
            creator: { "@type": "Organization", name: site.name },
            creditText: site.name,
            copyrightNotice: `© ${site.name}`,
          })),
        }}
      />
    </article>
  );
}
