import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services",
  description: "Wedding photography, portrait sittings and brand films in Sri Lanka: what's included and delivery times. Every commission is quoted individually.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="page pt-16 pb-12 lg:pt-24 lg:pb-16">
        <p className="eyebrow">Services</p>
        <h1 className="mt-4 max-w-4xl font-display text-display text-balance">
          Three ways to work with us, each shaped around you.
        </h1>
      </section>

      <section aria-label="Packages" className="page">
        <div className="grid divide-y divide-divider border-y border-divider lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} detailed />
          ))}
        </div>
      </section>

      <section aria-labelledby="custom-title" className="page grid gap-6 py-16 lg:grid-cols-12 lg:gap-x-8 lg:py-24">
        <h2 id="custom-title" className="eyebrow lg:col-span-3 lg:pt-2">
          Pricing
        </h2>
        <div className="reveal flex flex-col items-start gap-8 lg:col-span-8 lg:col-start-4">
          <p className="font-display text-headline-lg text-pretty">
            Every celebration is different, so every commission is quoted individually. Tell us what you have in
            mind and we&apos;ll send a quote shaped around it.
          </p>
          <div className="flex flex-wrap items-center gap-8">
            <Link href="/contact" className="button-primary">
              Ask for a quote →
            </Link>
            <a href={site.instagram.url} className="link-underline" target="_blank" rel="noopener noreferrer">
              Message us on Instagram →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
