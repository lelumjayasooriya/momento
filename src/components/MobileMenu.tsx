"use client";

import Link from "next/link";
import { useRef } from "react";
import { NavLinks } from "./NavLinks";
import { site } from "@/data/site";

/** Full-screen overlay nav for small screens. A native modal <dialog> gives focus
 *  containment, Esc/back-gesture closing and focus return without extra code. */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <div className="flex items-center gap-6 lg:hidden">
      <Link href="/contact" className="link-underline">
        Enquire →
      </Link>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="eyebrow min-h-11 text-ink"
      >
        Menu
      </button>

      <dialog
        ref={dialog}
        aria-label="Menu"
        className="overlay m-0 h-dvh w-full border-0 bg-surface p-0 text-ink"
        // Close once a link is followed, including a link to the current page.
        onClick={(e) => (e.target as HTMLElement).closest("a") && close()}
      >
        <div className="flex h-full flex-col justify-between px-5 pb-8">
          <div className="flex h-[var(--header-h)] items-center justify-between">
            <span className="font-wordmark text-wordmark uppercase">{site.name}</span>
            <button type="button" onClick={close} autoFocus className="eyebrow min-h-11 text-ink">
              Close
            </button>
          </div>

          <nav aria-label="Mobile">
            <NavLinks
              className="flex flex-col gap-6 border-y border-divider py-12"
              linkClassName="font-display text-headline-lg"
            />
          </nav>

          <div className="flex items-center justify-between">
            <Link href="/contact" className="link-underline">
              Enquire →
            </Link>
            <span className="eyebrow">{site.country}</span>
          </div>
        </div>
      </dialog>
    </div>
  );
}
