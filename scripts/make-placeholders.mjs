// Generates the labelled placeholder photos in src/assets/.
// Run once with `npm run placeholders`. Replace the JPEGs with real photos
// (same file names, or update the imports in src/data/) when they are ready.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../src/assets");

// Warm, muted tones so the grid reads like a contact sheet, not a test pattern.
const tones = ["#C9B8A8", "#A89585", "#B5A089", "#D8C7B5", "#9D8B78", "#BFAE9C", "#8C7B6B", "#CDBBA6"];

const sizes = {
  landscape: [1800, 1200],
  portrait: [1200, 1600],
  square: [1400, 1400],
  wide: [2400, 1200],
};

const projects = {
  "nadeesha-kavin": ["portrait", "landscape", "portrait", "landscape", "portrait"],
  "amaya-ruwan": ["landscape", "portrait", "landscape", "square", "portrait"],
  "dilini-at-home": ["portrait", "portrait", "square", "landscape", "portrait"],
  "the-perera-family": ["landscape", "square", "portrait", "landscape", "portrait"],
  "the-loom-house": ["landscape", "landscape", "portrait", "landscape", "square"],
  "harbour-light-hotel": ["landscape", "portrait", "landscape", "landscape", "portrait"],
};

const singles = [
  ["site/hero.jpg", "wide", "Full-bleed hero"],
  ["site/about-portrait.jpg", "portrait", "Founder portrait"],
  ["journal/monsoon-wedding.jpg", "landscape", "Journal cover"],
  ["journal/why-we-still-shoot-film.jpg", "landscape", "Journal cover"],
  ["journal/portraits-at-home.jpg", "landscape", "Journal cover"],
];

let toneIndex = 0;
async function make(file, shape, label) {
  const [w, h] = sizes[shape];
  const bg = tones[toneIndex++ % tones.length];
  const fontSize = Math.round(w / 28);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <g font-family="Helvetica, Arial, sans-serif" fill="#1A1714" text-anchor="middle">
      <text x="50%" y="48%" font-size="${fontSize}" letter-spacing="${fontSize / 6}">PLACEHOLDER</text>
      <text x="50%" y="${48 + 7}%" font-size="${fontSize * 0.55}" opacity="0.7">${label}</text>
    </g>
  </svg>`;
  const out = path.join(root, file);
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(Buffer.from(svg)).jpeg({ quality: 70, mozjpeg: true }).toFile(out);
}

for (const [slug, shapes] of Object.entries(projects)) {
  for (const [i, shape] of shapes.entries()) {
    const n = String(i + 1).padStart(2, "0");
    await make(`projects/${slug}/${n}.jpg`, shape, `${slug} · ${n}`);
  }
}
for (const [file, shape, label] of singles) await make(file, shape, label);

console.log("Placeholders written to src/assets/");
