"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";

/** Primary nav links with aria-current on the active section. */
export function NavLinks({ className, linkClassName }: { className?: string; linkClassName?: string }) {
  const pathname = usePathname();
  return (
    <ul className={className}>
      {nav.map(({ href, label }) => {
        const current = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={current ? "page" : undefined}
              className={`link ${current ? "underline underline-offset-6 decoration-1" : ""} ${linkClassName ?? ""}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
