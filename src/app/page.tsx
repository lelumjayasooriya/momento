import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ServiceCard } from "@/components/ServiceCard";
import { ClosingCta } from "@/components/ClosingCta";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ description: site.description, path: "/" });

export default function Home() {
  return (
    <>
      <Hero />

      <section id="studio" aria-label="The studio" className="page py-24 lg:py-32">
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-x-8">
          <p className="eyebrow lg:col-span-3 lg:pt-2">The studio</p>
          <p className="reveal font-display text-headline-lg text-pretty lg:col-span-8 lg:col-start-4">
            We photograph and film the days that matter, quietly and honestly, so you have something true to hold onto
            long after.
          </p>
        </div>
      </section>

      <section aria-labelledby="services-title" className="page border-t border-divider pt-16 pb-24 lg:pb-32">
        <h2 id="services-title" className="eyebrow mb-6 lg:mb-12">
          Services
        </h2>
        <div className="grid divide-y divide-divider border-y border-divider lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
        <Link href="/services" className="link-underline mt-12 inline-block">
          All services →
        </Link>
      </section>

      <ClosingCta />
    </>
  );
}
