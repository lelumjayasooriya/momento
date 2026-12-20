// Journal posts. Each paragraph is one string; add a post by adding an entry.
// PLACEHOLDER content.
import type { StaticImageData } from "next/image";

import monsoon from "@/assets/journal/monsoon-wedding.jpg";
import film from "@/assets/journal/why-we-still-shoot-film.jpg";
import home from "@/assets/journal/portraits-at-home.jpg";

export type Post = {
  slug: string;
  title: string;
  date: string; // ISO yyyy-mm-dd
  excerpt: string;
  cover: { src: StaticImageData; alt: string };
  body: string[];
};

export const posts: Post[] = [
  {
    slug: "notes-from-a-monsoon-wedding",
    title: "Notes from a monsoon wedding",
    date: "2026-06-14",
    excerpt: "What we learned photographing a wedding in tea country while the rain refused to stop.",
    cover: { src: monsoon, alt: "Placeholder: a wedding party under umbrellas on a tea estate" },
    body: [
      "Rain is the thing couples worry about most, and the thing we worry about least. Soft, even light; deep greens; people standing closer together than they would in the sun.",
      "We carry clear umbrellas, two spare bodies in dry bags and a towel for every lens. Beyond that, the plan is simply to keep going.",
      "The best frame of the day was a grandmother laughing as she lifted her saree over a puddle. Nobody would have posed that.",
    ],
  },
  {
    slug: "why-we-still-shoot-film",
    title: "Why we still shoot film",
    date: "2026-03-02",
    excerpt: "A roll of 35mm at every portrait sitting, and why it slows everyone down in a good way.",
    cover: { src: film, alt: "Placeholder: a 35mm camera on a wooden table beside a window" },
    body: [
      "Thirty-six frames is not many. When people see the camera come out, they settle. So do we.",
      "Film is not better, it is different: the grain, the way skin renders, the small surprises when the scans come back a week later.",
      "Every portrait client gets a handful of film frames in their gallery, mixed in with the digital work.",
    ],
  },
  {
    slug: "planning-a-portrait-sitting-at-home",
    title: "Planning a portrait sitting at home",
    date: "2025-11-20",
    excerpt: "Your own home is almost always the best location. A short guide to getting ready.",
    cover: { src: home, alt: "Placeholder: afternoon light falling across a living room" },
    body: [
      "Pick the room with the best window, not the tidiest one. We will move a chair or two; we will not judge the bookshelf.",
      "Wear what you would wear on a good day. Solid colours photograph more calmly than prints.",
      "Plan for two hours and nothing after. The good pictures usually happen once everyone forgets the time.",
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
