import Link from "next/link";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";
import { site } from "@/data/site";

/** Fixed header. It shrinks and gains a hairline on scroll via CSS (.site-header in globals.css). */
export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-40 bg-surface">
      <div className="page flex h-full items-center justify-between">
        <Link href="/" className="link" aria-label={`${site.name}, home`}>
          {/* LOGO: to use an image logo, replace the span below with
              <Image src={logo} alt="" className="h-6 w-auto" /> (import logo from "@/assets/logo.png"). */}
          <span id="brand-logo" className="font-wordmark text-wordmark uppercase">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex lg:items-center lg:gap-8 xl:gap-12">
          <NavLinks className="flex items-center gap-8 xl:gap-12" />
          <Link href="/contact" className="link-underline">
            Enquire →
          </Link>
        </nav>

        <MobileMenu />
      </div>
    </header>
  );
}
