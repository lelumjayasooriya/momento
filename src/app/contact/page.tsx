import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Enquire about wedding photography, a portrait sitting or a brand film in Sri Lanka.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="page grid gap-16 pt-16 pb-24 lg:grid-cols-12 lg:gap-x-8 lg:pt-24 lg:pb-32">
      <div className="lg:col-span-4">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-4 font-display text-display text-balance">Tell us what you&apos;re planning.</h1>
        <p className="mt-6 text-body-lg">{site.responseTime}</p>

        <h2 className="eyebrow mt-12 mb-4">Or reach us directly</h2>
        <ul className="flex flex-col gap-3 text-body-lg">
          <li>
            <a href={site.instagram.url} className="link-underline" target="_blank" rel="noopener noreferrer">
              Instagram {site.instagram.handle} →
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="link-underline">
              {site.email}
            </a>
          </li>
        </ul>
      </div>

      <div className="lg:col-span-7 lg:col-start-6">
        <ContactForm />
      </div>
    </section>
  );
}
