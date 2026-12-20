// Studio-wide details. Everything marked PLACEHOLDER needs real values before launch.

export const site = {
  name: "Momento",
  tagline: "Something to remember it by.",
  description:
    "Momento is a photography and videography studio in Sri Lanka for weddings, portraits and brand films, told quietly and honestly.",
  // Set NEXT_PUBLIC_SITE_URL on your host (e.g. https://momento.lk); used for sitemap, canonical URLs and social cards.
  // On Vercel it falls back to the project's production domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  email: "hello@momento.lk", // PLACEHOLDER
  phone: "+94 77 000 0000", // PLACEHOLDER
  instagram: { handle: "@momento.professional", url: "https://www.instagram.com/momento.professional" },
  country: "Sri Lanka",
  responseTime: "We reply within 24 hours.",
  founder: {
    name: "Founder Name", // PLACEHOLDER
    role: "Founder & lead photographer",
  },
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
] as const;
