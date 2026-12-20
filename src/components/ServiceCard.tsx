import Link from "next/link";
import type { Service } from "@/data/services";

/** One service. `detailed` adds inclusions and delivery for the Services page. */
export function ServiceCard({ service, index, detailed = false }: { service: Service; index: number; detailed?: boolean }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <article id={service.slug} className="flex flex-col justify-between gap-8 py-8 lg:gap-12 lg:px-12 lg:py-12 lg:first:pl-0 lg:last:pr-0">
      <div className="flex flex-col gap-4">
        <span className="eyebrow tabular-nums">{number}</span>
        <h3 className="font-display text-headline-md">{service.title}</h3>
        <p className="text-muted text-pretty">{service.summary}</p>

        {detailed && (
          <>
            <h4 className="eyebrow mt-4">What&apos;s included</h4>
            <ul className="flex flex-col gap-2 border-t border-divider pt-4">
              {service.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h4 className="eyebrow mt-4">Delivery</h4>
            <p>{service.delivery}</p>
          </>
        )}
      </div>

      <div>
        {detailed ? (
          <Link href="/contact" className="link-underline">
            Enquire about {service.title.toLowerCase()} →
          </Link>
        ) : (
          <Link href={`/services#${service.slug}`} className="link">
            Details →
          </Link>
        )}
      </div>
    </article>
  );
}
