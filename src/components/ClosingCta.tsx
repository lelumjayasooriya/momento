import Link from "next/link";

/** The orange enquiry band that closes most pages. Ink text on brand orange is 5.8:1 (AA). */
export function ClosingCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-brand text-ink">
      <div className="page flex flex-col items-start gap-8 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-24">
        <div className="reveal flex max-w-2xl flex-col gap-4">
          <p className="font-sans text-label uppercase">2026 &amp; 2027 commissions</p>
          <h2 id="cta-title" className="font-display text-headline-lg text-balance">
            Planning a wedding, portrait sitting, or brand film in Sri Lanka?
          </h2>
        </div>
        <Link href="/contact" className="button-primary shrink-0">
          Enquire →
        </Link>
      </div>
    </section>
  );
}
