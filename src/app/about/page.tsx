import Image from "next/image";
import { ClosingCta } from "@/components/ClosingCta";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import portrait from "@/assets/site/about-portrait.jpg";

export const metadata = pageMeta({
  title: "About",
  description: "Momento is a small photography and film studio in Sri Lanka. Quiet coverage, natural light and honest edits.",
  path: "/about",
});

const approach = [
  ["Quiet coverage", "We work at the edges of the day with small cameras, and no flash where we can avoid it."],
  ["Natural light", "We plan around the light, not the other way round, so pictures look like the day felt."],
  ["Honest edits", "True colour and real skin. Nothing that will date the pictures in five years."],
];

// PLACEHOLDER: replace with real publications and notable clients.
const recognition = ["Wedding magazine name", "Travel journal name", "Boutique hotel group", "Design studio client"];

export default function AboutPage() {
  return (
    <>
      <section className="page pt-16 pb-16 lg:pt-24 lg:pb-24">
        <p className="eyebrow">About</p>
        <figure className="mt-4 max-w-5xl">
          <blockquote className="font-display text-display text-balance">
            <p>“The pictures I treasure most were never the posed ones. They were the moments in between.”</p>
          </blockquote>
          <figcaption className="mt-8 text-muted">
            {site.founder.name}, {site.founder.role}
          </figcaption>
        </figure>
      </section>

      <section className="page grid gap-12 border-t border-divider py-16 lg:grid-cols-12 lg:gap-x-8 lg:py-24">
        <Image
          src={portrait}
          alt={`Placeholder: portrait of ${site.founder.name} holding a camera by a window`}
          placeholder="blur"
          sizes="(min-width: 64rem) 40vw, 100vw"
          className="reveal h-auto w-full lg:col-span-5"
        />
        <div className="flex flex-col gap-6 text-body-lg text-pretty lg:col-span-6 lg:col-start-7 lg:self-end">
          <h2 className="eyebrow">The studio</h2>
          <p>
            Momento is a small studio in Sri Lanka photographing and filming weddings, portraits and brand stories. We
            take on a limited number of commissions each year so every one gets our full attention.
          </p>
          <p>
            We started with weddings, and it shaped how we work everywhere else: arrive early, stay out of the way,
            and look for the moment just before or just after the one everyone expects.
          </p>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="page border-t border-divider py-16 lg:py-24">
        <h2 id="approach-title" className="eyebrow mb-8 lg:mb-12">
          Approach
        </h2>
        <ol className="grid divide-y divide-divider border-y border-divider lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {approach.map(([title, text], i) => (
            <li key={title} className="reveal flex flex-col gap-4 py-8 lg:px-12 lg:py-12 lg:first:pl-0 lg:last:pr-0">
              <span className="eyebrow tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-headline-md">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="recognition-title" className="page border-t border-divider py-16 lg:py-24">
        <h2 id="recognition-title" className="eyebrow mb-8">
          Featured in &amp; worked with
        </h2>
        <ul className="grid gap-4 font-display text-headline-sm sm:grid-cols-2 lg:grid-cols-4">
          {recognition.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
