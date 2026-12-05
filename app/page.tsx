import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gauge, Handshake, MessageSquare, Wrench } from "lucide-react";
import HeroVisual from "@/components/HeroVisual";
import { Button, Container, Eyebrow, FaqList, Section } from "@/components/ui";
import { HEADLINE, HOME_FAQS, PRICE_CAVEAT, SUPPORTING, TAGLINE } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: { absolute: "Icepath | Websites and local visibility for service businesses" },
  description:
    "Websites, local visibility, and smarter digital systems for growing service businesses. Starting in Utah, available across the United States.",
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
    text: "Lead capture, email automation, and digital systems that make managing your online presence easier.",
  },
];

const REASONS = [
  {
    icon: MessageSquare,
    title: "Direct communication",
    text: "Work directly with the person building and managing your digital systems.",
  },
  {
    icon: Wrench,
    title: "Practical solutions",
    text: "No unnecessary complexity, and no bloated agency retainer.",
  },
  {
    icon: Gauge,
    title: "Built for performance",
    text: "Fast, responsive, search-friendly websites.",
  },
  {
    icon: Handshake,
    title: "Long-term partnership",
    text: "A dependable technical partner as your business grows.",
  },
];

const STEPS = [
  { title: "Discover", text: "We learn about your business, customers, and goals." },
  { title: "Plan", text: "We identify the most valuable improvements and establish a clear scope." },
  { title: "Build", text: "We develop and implement the agreed digital solutions." },
  { title: "Improve", text: "We monitor performance and identify opportunities for improvement." },
];

export default function HomePage() {
  return (
    <>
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
          <h2 className="type-h2 text-balance text-ink">
            Everything your business needs to compete online.
          </h2>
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

      <Section id="services" tone="white">
        <div className="max-w-2xl">
          <Eyebrow tone="quiet">Services</Eyebrow>
          <h2 className="type-h2 mt-3 text-balance text-ink">
            Simple solutions. Stronger digital foundations.
          </h2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <article key={service.slug} className="flex flex-col rounded-2xl border border-hairline bg-snow p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-quiet uppercase">
                Service {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-xl font-semibold text-ink">{service.navLabel}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-quiet">{service.lede}</p>
              <p className="mt-6 text-2xl font-semibold tracking-tight text-ink">
                {service.price}
                <span className="ml-2 text-sm font-medium text-quiet">{service.priceSuffix}</span>
              </p>
              <ul className="mt-4 space-y-2">
                {service.deliverables.slice(0, 5).map((item) => (
                  <li key={item.title} className="text-sm text-quiet">
                    {item.title}
                  </li>
                ))}
              </ul>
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

      <Section tone="night">
        <h2 className="type-h2 max-w-2xl text-balance text-snow">
          A better way to manage your digital presence.
        </h2>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2">
          {REASONS.map((item) => (
            <li key={item.title} className="border-t border-white/10 pt-5">
              <item.icon className="h-5 w-5 text-ice" aria-hidden="true" />
              <h3 className="mt-4 font-semibold text-snow">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <h2 className="type-h2 max-w-2xl text-balance text-ink">
          From first conversation to a stronger digital presence.
        </h2>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <p className="text-sm font-semibold text-glacier tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-quiet">{step.text}</p>
            </li>
          ))}
        </ol>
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
