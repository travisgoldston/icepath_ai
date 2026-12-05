import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import HeroVisual from "@/components/HeroVisual";
import JsonLd from "@/components/JsonLd";
import { Button, Container, Eyebrow, FaqList, Section } from "@/components/ui";
import { HEADLINE, HOME_FAQS, PRICE_CAVEAT, SUPPORTING, TAGLINE } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: { absolute: "Icepath | Websites and local visibility for service businesses" },
  description:
    "Websites from $1,500, local visibility for $349 a month, and website care for $149 a month. For service businesses, starting in Utah and available across the United States.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Icepath | Websites and local visibility",
    description: SUPPORTING,
    url: "https://icepath.ai/",
    type: "website",
  },
};

const PILLARS = [
  {
    number: "01",
    title: "Build",
    text: "Professional websites designed to establish trust and turn visitors into inquiries.",
  },
  {
    number: "02",
    title: "Get Found",
    text: "Local SEO and Google Business Profile improvements that help customers discover your business.",
  },
  {
    number: "03",
    title: "Grow",
    text: "Website care that keeps the site current, handles small edits, and gives the next inquiry somewhere to land.",
  },
];

const START_HERE = [
  {
    href: "/websites",
    title: "The site is missing, or you would not send a customer to it",
    text: "Website development, from $1,500.",
  },
  {
    href: "/local-seo",
    title: "You have a site, and customers still have trouble finding you",
    text: "Local visibility, $349 a month.",
  },
  {
    href: "/website-care",
    title: "The site is fine, and you want it looked after",
    text: "Website care, $149 a month.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <section className="relative overflow-hidden bg-night text-snow">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(117,191,255,0.16),transparent_55%)]"
          aria-hidden="true"
        />
        <Container className="relative py-20 sm:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Eyebrow>Icepath</Eyebrow>
              <h1 className="type-display mt-5 text-balance text-snow">{HEADLINE}</h1>
              <p className="type-lead mt-5 max-w-xl text-slate">{SUPPORTING}</p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
                <Button href="/contact">Get a Free Website Review</Button>
                <Button href="/#services" variant="secondary">
                  Explore Our Services
                </Button>
              </div>
              <p className="mt-6 text-sm text-slate">{TAGLINE}</p>
            </div>
            <HeroVisual />
          </div>
        </Container>
      </section>

      <Section>
        <div className="max-w-2xl">
          <h2 className="type-h2 text-balance text-ink">Build it, get found, and keep it running.</h2>
        </div>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {PILLARS.map((item) => (
            <li key={item.number} className="rounded-2xl border border-hairline bg-white p-6 shadow-card">
              <p className="text-sm font-semibold text-glacier">{item.number}</p>
              <h3 className="mt-4 text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-quiet">{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="white">
        <div className="max-w-2xl">
          <Eyebrow tone="quiet">Start here</Eyebrow>
          <h2 className="type-h2 mt-3 text-balance text-ink">Which of these sounds like the business?</h2>
        </div>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {START_HERE.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex h-full flex-col rounded-2xl border border-hairline bg-snow p-6 hover:border-ink"
              >
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-quiet">{item.text}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-ink">
                  See the service
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="services">
        <div className="max-w-2xl">
          <Eyebrow tone="quiet">Services</Eyebrow>
          <h2 className="type-h2 mt-3 text-balance text-ink">Three ways to hire Icepath.</h2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article key={service.slug} className="flex flex-col rounded-2xl border border-hairline bg-white p-6">
              <h3 className="text-xl font-semibold text-ink">{service.navLabel}</h3>
              <p className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                {service.price}
                <span className="ml-2 text-sm font-medium text-quiet">{service.priceSuffix}</span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-quiet">{service.cardFor}</p>
              <ul className="mt-5 space-y-2">
                {service.cardIncludes.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-glacier" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-quiet">{service.cardExcludes}</p>
              <Link
                href={`/${service.slug}`}
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-ink"
              >
                Explore {service.navLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-quiet">{PRICE_CAVEAT}</p>
      </Section>

      <Section tone="white">
        <h2 className="type-h2 text-ink">Questions owners ask first</h2>
        <div className="mt-8">
          <FaqList items={HOME_FAQS} />
        </div>
      </Section>

      <section className="bg-snow">
        <Container className="pb-20 sm:pb-28">
          <div className="rounded-3xl bg-night px-6 py-14 text-center sm:px-12">
            <h2 className="type-h2 text-balance text-snow">Ready to build a stronger digital presence?</h2>
            <p className="type-lead mx-auto mt-4 max-w-xl text-slate">
              Let&apos;s identify what&apos;s working, what&apos;s missing, and where your business could
              improve online.
            </p>
            <div className="mt-8">
              <Button href="/contact">Get a Free Website Review</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
