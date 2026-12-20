// Services. Edit freely; the home page and /services both read from here.

export type Service = {
  slug: string;
  title: string;
  summary: string; // one or two lines, shown on the home page
  includes: string[];
  delivery: string;
};

export const services: Service[] = [
  {
    slug: "weddings",
    title: "Weddings",
    summary:
      "Quiet documentary coverage of multi-day celebrations across Sri Lanka, told with natural light and unhurried pacing.",
    includes: [
      "Up to 10 hours of coverage on the day",
      "Two photographers",
      "400+ edited images in a private online gallery",
      "Pre-wedding planning call and timeline help",
      "Optional highlight film and printed album",
    ],
    delivery: "Sneak peek in 72 hours, full gallery in 8 weeks",
  },
  {
    slug: "portraits",
    title: "Portraits",
    summary:
      "Intimate editorial sittings for couples, families and creatives, photographed on digital and 35mm film in spaces that feel yours.",
    includes: [
      "Two-hour sitting at one location",
      "Digital and a roll of 35mm film",
      "40 edited images in a private online gallery",
      "Styling and location advice",
    ],
    delivery: "Full gallery in 2 weeks",
  },
  {
    slug: "brand-films",
    title: "Brand Films",
    summary:
      "Tactile visual storytelling for boutique hotels, architects and independent makers rooted in place and craft.",
    includes: [
      "Pre-production call, script and shot list",
      "One shoot day with a two-person crew",
      "A 60–90 second film plus three social cuts",
      "Licensed music and colour grade",
      "A set of edited stills from the shoot",
    ],
    delivery: "First cut in 3 weeks, final delivery in 4 weeks",
  },
];
