"use client";

import Image from "next/image";
import { useState } from "react";
import { autoplay, type Photo } from "@/data/projects";

/** Shows the poster until asked, so the video player's scripts only load on demand. */
export function FilmPlayer({ src, title, poster }: { src: string; title: string; poster: Photo }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video bg-ink">
      {playing ? (
        <iframe
          src={autoplay(src)}
          title={`${title}, film`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 cursor-pointer">
          <Image
            src={poster.src}
            alt=""
            fill
            placeholder="blur"
            sizes="(min-width: 90rem) 1312px, 100vw"
            className="object-cover transition-opacity duration-180 ease-out group-hover:opacity-85"
          />
          <span className="button-primary absolute bottom-6 left-6">Play the film →</span>
        </button>
      )}
    </div>
  );
}
