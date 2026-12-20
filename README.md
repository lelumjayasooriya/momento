# Momento

Website for Momento, a photography and videography studio in Sri Lanka.
Built with Next.js (App Router), TypeScript and Tailwind CSS. The look follows the Stitch
design in `stitch_momento_studio_homepage/`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # contact-form validation tests
npm run build      # production build
```

## Where things live

| What | File |
| --- | --- |
| Studio name, email, Instagram | `src/data/site.ts` |
| Projects (Work page, home teaser, project pages) | `src/data/projects.ts` |
| Services (what's included, delivery times; no prices, quotes are given on enquiry) | `src/data/services.ts` |
| Journal posts | `src/data/posts.ts` |
| Colours, fonts, type sizes, animation timing | top of `src/app/globals.css` |
| Photos | `src/assets/` |

Anything marked `PLACEHOLDER` in those files needs real content before launch.

## Add a project

1. Create `src/assets/projects/<project-slug>/` and add the photos (JPEG, about 2000px on the long edge).
2. In `src/data/projects.ts`, import each photo at the top:
   `import ab1 from "@/assets/projects/<project-slug>/01.jpg";`
3. Add an entry to the `projects` array with a title, category (`wedding`, `portrait` or `film`),
   client, location, date, story, a `cover` photo and the `images` sequence. Give every photo
   descriptive `alt` text. Set each image's `width` (`full`, `wide`, `half`, `narrow`) to shape the
   project page; two `half` images in a row sit side by side.
4. For a film, add `video` with the embed URL, such as `https://player.vimeo.com/video/<id>?dnt=1`.

The project appears in the gallery, on its own page and in the sitemap automatically.
The home page doesn't show projects yet. Once real photos are in, a "Selected work" grid can go back
between the studio statement and services, using `src/components/ProjectCard.tsx`.

To swap the placeholder photos, replace the JPEGs in `src/assets/` with real photos of the same
file names. Placeholders were generated with `npm run placeholders`.

## Swap the logo

The header and footer show the name as text inside `#brand-logo` and `#brand-logo-footer`
(see the `LOGO:` comments in `src/components/Header.tsx` and `src/components/Footer.tsx`).
To use an image instead, put the file in `src/assets/` and replace the `<span>` with
`<Image src={logo} alt="" className="h-6 w-auto" />`.

The square logo in `src/assets/logo.png` is used by the home hero. The favicon
(`src/app/icon.png`, `apple-icon.png`) and social-share image (`opengraph-image.jpg`,
`twitter-image.jpg`) were made from it. Replace those files to update them.

## Contact form

The form posts to `src/app/api/contact/route.ts`, which validates each field and silently drops
spam caught by the hidden honeypot field. **Sending email is stubbed:** the route only logs each
enquiry. The comment above `sendEnquiryEmail` shows how to connect Resend (or another provider)
with an `RESEND_API_KEY` environment variable.

## Deploy

The easiest host is Vercel:

1. Push this repo to GitHub and import it at vercel.com/new (it detects Next.js automatically).
2. Under Settings → Environment Variables, add `NEXT_PUBLIC_SITE_URL` (your domain, e.g.
   `https://momento.lk`) and your email provider key.
3. Deploy, then add your domain under Settings → Domains.

Any host that runs Node 22.18 or newer works too: `npm run build && npm start`.

## Motion

All animation is CSS. The header shrinks as you scroll and blocks fade in as they enter the screen
(scroll-driven animations, so browsers without support show everything with no motion). Pages fade in
on navigation, and the menu and lightbox fade in and out. Spatial motion is turned off for anyone
with "reduce motion" switched on.
