import Image from "next/image";
import { site } from "@/data/site";
import logo from "@/assets/logo.png";

/** Home hero: the quiet typographic opening from the Stitch design. */
export function Hero() {
  return (
    <section className="border-b border-divider">
        <div className="page flex min-h-[60svh] flex-col justify-end gap-8 pt-24 pb-8 lg:min-h-[72svh] lg:gap-16 lg:pt-32 lg:pb-16">
          <Image src={logo} alt={`${site.name} logo`} preload sizes="128px" className="hero-rise size-24 lg:size-32" />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="flex max-w-3xl flex-col gap-4">
              <h1 className="hero-rise font-display text-display text-balance [--delay:80ms]">{site.tagline}</h1>
              <p className="hero-rise text-muted [--delay:160ms]">Weddings, portraits &amp; brand films · Sri Lanka</p>
            </div>
            <a href="#studio" className="eyebrow link self-end pb-1">
              Scroll
            </a>
          </div>
        </div>
      </section>
  );
}
