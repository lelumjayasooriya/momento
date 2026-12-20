"use client";

import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "./Lightbox";
import { categoryLabel, type Category, type GalleryItem } from "@/data/projects";

const filters: { label: string; value: Category | null }[] = [
  { label: "All", value: null },
  { label: "Weddings", value: "wedding" },
  { label: "Portraits", value: "portrait" },
  { label: "Films", value: "film" },
];

/** Filterable masonry grid (CSS columns). Images lazy-load via next/image. */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<Category | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const shown = filter ? items.filter((item) => item.project.category === filter) : items;

  return (
    <>
      <div role="group" aria-label="Filter work" className="mb-12 flex flex-wrap gap-x-8 border-b border-divider">
        {filters.map((f) => (
          <button
            key={f.label}
            type="button"
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
            className="link -mb-px min-h-11 border-b border-transparent text-label uppercase text-muted aria-pressed:border-ink aria-pressed:text-ink"
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        {shown.map((item, i) => (
          <li key={item.id} className="reveal mb-10 break-inside-avoid">
            <button type="button" onClick={() => setOpen(i)} className="group block w-full cursor-zoom-in text-left">
              <Image
                src={item.src}
                alt={item.alt}
                placeholder="blur"
                sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 100vw"
                className="h-auto w-full transition-opacity duration-180 ease-out group-hover:opacity-85"
              />
              <span className="eyebrow mt-3 block">
                {item.video ? "Film · Play →" : `${categoryLabel[item.project.category]} · ${item.project.title}`}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={shown} index={open} onIndexChange={setOpen} />
    </>
  );
}
