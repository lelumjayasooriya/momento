"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { autoplay, categoryLabel, type GalleryItem } from "@/data/projects";

type Props = {
  items: GalleryItem[];
  index: number | null; // null = closed
  onIndexChange: (index: number | null) => void;
};

/** Full-screen viewer on a native modal <dialog>: the browser handles focus containment,
 *  Esc / back gesture, and returning focus to the thumbnail that opened it.
 *  We add arrow keys, swipe and an embedded player for films. */
export function Lightbox({ items, index, onIndexChange }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const item = index === null ? null : items[index];

  useEffect(() => {
    if (item && !dialog.current?.open) dialog.current?.showModal();
  }, [item]);

  const go = (step: number) => {
    if (index !== null) onIndexChange((index + step + items.length) % items.length);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="lightbox-title"
      className="overlay m-0 h-dvh w-full border-0 bg-ink p-0 text-surface"
      onClose={() => onIndexChange(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {item && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-3 lg:px-16">
            <p className="text-label uppercase text-surface/70 tabular-nums">
              {index! + 1} / {items.length}
            </p>
            <button type="button" autoFocus onClick={() => dialog.current?.close()} className="link min-h-11 text-label uppercase">
              Close
            </button>
          </div>

          {/* touch-pan-y lets horizontal swipes reach our pointer handlers. */}
          <div
            className="relative min-h-0 flex-1 touch-pan-y px-5 lg:px-16"
            onPointerDown={(e) => (swipeStart.current = { x: e.clientX, y: e.clientY })}
            onPointerUp={(e) => {
              const start = swipeStart.current;
              swipeStart.current = null;
              if (!start) return;
              const dx = e.clientX - start.x;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - start.y)) go(dx < 0 ? 1 : -1);
            }}
          >
            {item.video ? (
              <div className="flex h-full items-center justify-center">
                <iframe
                  key={item.id}
                  src={autoplay(item.video)}
                  title={`${item.project.title}, film`}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  className="aspect-video max-h-full w-full border-0"
                />
              </div>
            ) : (
              <div className="relative h-full">
                <Image
                  key={item.id}
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="100vw"
                  placeholder="blur"
                  style={{ objectFit: "contain" }}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 px-5 py-4 lg:flex-row lg:items-end lg:justify-between lg:px-16 lg:py-6">
            <div aria-live="polite">
              <h1 id="lightbox-title" className="font-display text-headline-sm">
                {item.project.title}
              </h1>
              <p className="text-label uppercase text-surface/70">
                {categoryLabel[item.project.category]} · {item.project.location}
              </p>
            </div>
            <div className="flex items-center gap-8">
              <Link href={`/work/${item.project.slug}`} className="link" onClick={() => dialog.current?.close()}>
                View project →
              </Link>
              <button type="button" onClick={() => go(-1)} className="link min-h-11">
                ← Previous
              </button>
              <button type="button" onClick={() => go(1)} className="link min-h-11">
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
