// Projects power the Work gallery, the home page teaser and each /work/[slug] page.
// To add a project: put its photos in src/assets/projects/<slug>/, import them below,
// and add an entry to `projects`. Static imports give next/image the size and blur placeholder for free.
// All names, places and stories here are PLACEHOLDER content.
import type { StaticImageData } from "next/image";

import nk1 from "@/assets/projects/nadeesha-kavin/01.jpg";
import nk2 from "@/assets/projects/nadeesha-kavin/02.jpg";
import nk3 from "@/assets/projects/nadeesha-kavin/03.jpg";
import nk4 from "@/assets/projects/nadeesha-kavin/04.jpg";
import nk5 from "@/assets/projects/nadeesha-kavin/05.jpg";
import ar1 from "@/assets/projects/amaya-ruwan/01.jpg";
import ar2 from "@/assets/projects/amaya-ruwan/02.jpg";
import ar3 from "@/assets/projects/amaya-ruwan/03.jpg";
import ar4 from "@/assets/projects/amaya-ruwan/04.jpg";
import ar5 from "@/assets/projects/amaya-ruwan/05.jpg";
import dh1 from "@/assets/projects/dilini-at-home/01.jpg";
import dh2 from "@/assets/projects/dilini-at-home/02.jpg";
import dh3 from "@/assets/projects/dilini-at-home/03.jpg";
import dh4 from "@/assets/projects/dilini-at-home/04.jpg";
import dh5 from "@/assets/projects/dilini-at-home/05.jpg";
import pf1 from "@/assets/projects/the-perera-family/01.jpg";
import pf2 from "@/assets/projects/the-perera-family/02.jpg";
import pf3 from "@/assets/projects/the-perera-family/03.jpg";
import pf4 from "@/assets/projects/the-perera-family/04.jpg";
import pf5 from "@/assets/projects/the-perera-family/05.jpg";
import lh1 from "@/assets/projects/the-loom-house/01.jpg";
import lh2 from "@/assets/projects/the-loom-house/02.jpg";
import lh3 from "@/assets/projects/the-loom-house/03.jpg";
import lh4 from "@/assets/projects/the-loom-house/04.jpg";
import lh5 from "@/assets/projects/the-loom-house/05.jpg";
import hl1 from "@/assets/projects/harbour-light-hotel/01.jpg";
import hl2 from "@/assets/projects/harbour-light-hotel/02.jpg";
import hl3 from "@/assets/projects/harbour-light-hotel/03.jpg";
import hl4 from "@/assets/projects/harbour-light-hotel/04.jpg";
import hl5 from "@/assets/projects/harbour-light-hotel/05.jpg";

export type Category = "wedding" | "portrait" | "film";

/** How wide an image sits in the project page's sequence. */
export type ImageWidth = "full" | "wide" | "half" | "narrow";

export type Photo = {
  src: StaticImageData;
  alt: string;
  width?: ImageWidth;
};

export type Project = {
  slug: string;
  title: string;
  category: Category;
  client: string;
  location: string;
  date: string; // ISO yyyy-mm, shown as "February 2026"
  story: string;
  cover: Photo; // also the project page hero
  images: Photo[]; // the sequence below the story
  video?: string; // embed URL (Vimeo/YouTube) for films
};

export const categoryLabel: Record<Category, string> = {
  wedding: "Wedding",
  portrait: "Portrait",
  film: "Brand film",
};

// PLACEHOLDER: a public Vimeo sample. Replace with the studio's own embed URLs.
const sampleFilm = "https://player.vimeo.com/video/76979871?dnt=1";

export const projects: Project[] = [
  {
    slug: "nadeesha-kavin",
    title: "Nadeesha & Kavin",
    category: "wedding",
    client: "Nadeesha & Kavin",
    location: "Galle Fort",
    date: "2026-02",
    story:
      "Two days inside the old fort walls: a poruwa ceremony at dawn, a long lunch under the frangipani, and a reception that ran until the lighthouse came on. We kept to the edges and let the families carry the day.",
    cover: { src: nk1, alt: "Placeholder: bride and groom walking the Galle Fort ramparts at sunset" },
    images: [
      { src: nk2, alt: "Placeholder: wide view of the poruwa ceremony at dawn", width: "full" },
      { src: nk3, alt: "Placeholder: the bride's mother fastening her necklace", width: "half" },
      { src: nk4, alt: "Placeholder: guests at a long lunch table under frangipani trees", width: "half" },
      { src: nk5, alt: "Placeholder: the couple silhouetted by the Galle lighthouse", width: "narrow" },
    ],
  },
  {
    slug: "amaya-ruwan",
    title: "Amaya & Ruwan",
    category: "wedding",
    client: "Amaya & Ruwan",
    location: "Nuwara Eliya",
    date: "2025-11",
    story:
      "A small wedding in tea country, twenty guests and a morning that kept threatening rain. The mist never lifted, and nobody minded.",
    cover: { src: ar1, alt: "Placeholder: couple standing between rows of tea bushes in mist" },
    images: [
      { src: ar2, alt: "Placeholder: the bride holding her saree hem on a wet path", width: "narrow" },
      { src: ar3, alt: "Placeholder: guests sheltering on a colonial bungalow veranda", width: "full" },
      { src: ar4, alt: "Placeholder: close-up of hands and a ring on a teacup", width: "half" },
      { src: ar5, alt: "Placeholder: the couple laughing under a shared umbrella", width: "half" },
    ],
  },
  {
    slug: "dilini-at-home",
    title: "Dilini, at home",
    category: "portrait",
    client: "Dilini",
    location: "Colombo",
    date: "2026-04",
    story:
      "An afternoon sitting in a ceramicist's studio flat, photographed on digital and a single roll of film. Mostly window light, mostly quiet.",
    cover: { src: dh1, alt: "Placeholder: a woman seated by a tall window holding a clay bowl" },
    images: [
      { src: dh2, alt: "Placeholder: hands shaping clay on a wheel", width: "half" },
      { src: dh3, alt: "Placeholder: shelves of unglazed pots in soft light", width: "half" },
      { src: dh4, alt: "Placeholder: wide view of the studio flat at golden hour", width: "wide" },
      { src: dh5, alt: "Placeholder: a portrait in profile against a plaster wall", width: "narrow" },
    ],
  },
  {
    slug: "the-perera-family",
    title: "The Perera family",
    category: "portrait",
    client: "The Perera family",
    location: "Kandy",
    date: "2025-12",
    story:
      "Three generations in the garden of the family house before it was sold. We made the pictures they asked for, and a few they didn't know they wanted.",
    cover: { src: pf1, alt: "Placeholder: three generations of a family seated on garden steps" },
    images: [
      { src: pf2, alt: "Placeholder: a grandmother and grandchild sharing a book", width: "narrow" },
      { src: pf3, alt: "Placeholder: children running across a lawn", width: "half" },
      { src: pf4, alt: "Placeholder: the old house seen from the garden gate", width: "full" },
      { src: pf5, alt: "Placeholder: a father adjusting his son's collar", width: "half" },
    ],
  },
  {
    slug: "the-loom-house",
    title: "The Loom House",
    category: "film",
    client: "The Loom House",
    location: "Kurunegala",
    date: "2026-03",
    story:
      "A short film for a handloom cooperative about the rhythm of the work: the shuttle, the thread, the women who have done this for forty years. Shot over two days with natural light and no script.",
    cover: { src: lh1, alt: "Placeholder: a weaver at a wooden handloom, still from the film" },
    images: [
      { src: lh2, alt: "Placeholder: spools of coloured thread on a bench", width: "wide" },
      { src: lh3, alt: "Placeholder: close-up of a shuttle passing through warp threads", width: "half" },
      { src: lh4, alt: "Placeholder: finished cloth drying in a courtyard", width: "half" },
      { src: lh5, alt: "Placeholder: portrait of the cooperative's oldest weaver", width: "narrow" },
    ],
    video: sampleFilm,
  },
  {
    slug: "harbour-light-hotel",
    title: "Harbour Light Hotel",
    category: "film",
    client: "Harbour Light Hotel",
    location: "Trincomalee",
    date: "2025-09",
    story:
      "A brand film for a twelve-room hotel on the harbour: one day, first light to last, told from the point of view of the house.",
    cover: { src: hl1, alt: "Placeholder: a hotel terrace overlooking the harbour at dawn, still from the film" },
    images: [
      { src: hl2, alt: "Placeholder: linen curtains moving in a guest room", width: "narrow" },
      { src: hl3, alt: "Placeholder: fishing boats returning at sunrise", width: "full" },
      { src: hl4, alt: "Placeholder: breakfast laid on a teak table", width: "half" },
      { src: hl5, alt: "Placeholder: a staff member lighting lanterns at dusk", width: "half" },
    ],
    video: sampleFilm,
  },
];

/** The embed URL with autoplay on, for players opened by a click. */
export function autoplay(embedUrl: string) {
  const url = new URL(embedUrl);
  url.searchParams.set("autoplay", "1");
  return url.href;
}

export function formatProjectDate(date: string) {
  return new Date(`${date}-01T00:00:00Z`).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export type GalleryItem = Photo & {
  id: string;
  project: Pick<Project, "slug" | "title" | "category" | "location">; // slim: this is sent to the browser
  video?: string;
};

/** Every project photo, flattened for the Work gallery. A film's cover opens its video. */
export const galleryItems: GalleryItem[] = projects.flatMap(({ slug, title, category, location, cover, images, video }) =>
  [cover, ...images].map((photo, i) => ({
    ...photo,
    id: `${slug}-${i}`,
    project: { slug, title, category, location },
    video: i === 0 ? video : undefined,
  })),
);
