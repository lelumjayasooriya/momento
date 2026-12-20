import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page flex min-h-[70svh] flex-col justify-end gap-8 pt-24 pb-16 lg:pb-24">
      <p className="eyebrow">404 · Page not found</p>
      <h1 className="max-w-4xl font-display text-display text-balance">This moment wasn&apos;t kept.</h1>
      <p className="max-w-xl text-body-lg text-muted">
        The page you&apos;re looking for has moved or never existed. The work, though, is all still here.
      </p>
      <div className="flex flex-wrap gap-8">
        <Link href="/" className="button-primary">
          Back to the home page →
        </Link>
        <Link href="/work" className="link-underline self-center">
          See the work →
        </Link>
      </div>
    </section>
  );
}
