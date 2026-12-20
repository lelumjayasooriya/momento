import Link from "next/link";
import { nav, site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-divider">
      <div className="page grid gap-12 py-12 lg:grid-cols-12 lg:py-16">
        <div className="lg:col-span-4">
          {/* LOGO: swap this text for the image logo here too (see Header.tsx). */}
          <span id="brand-logo-footer" className="font-wordmark text-[clamp(3rem,8vw,5rem)] leading-none uppercase">
            {site.name}
          </span>
          <p className="mt-4 font-display text-headline-sm">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3 lg:col-start-6">
          <h2 className="eyebrow mb-4">Studio</h2>
          <ul className="flex flex-col gap-2">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="link">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="eyebrow mb-4">Get in touch</h2>
          <ul className="flex flex-col gap-2">
            <li>
              <a href={`mailto:${site.email}`} className="link">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.instagram.url} className="link" target="_blank" rel="noopener noreferrer">
                Instagram →
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="page flex flex-wrap justify-between gap-4 border-t border-divider py-6">
        {/* shortcut: the year is fixed; update it each January (or compute it at build time). */}
        <p className="eyebrow">© 2026 {site.name}</p>
        <p className="eyebrow">{site.country}</p>
      </div>
    </footer>
  );
}
