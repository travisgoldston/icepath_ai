import type { Metadata } from "next";
import {
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import {
  Button,
  Container,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import { TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Icepath exists to make powerful technology more useful and accessible to the businesses that need it most.",
  openGraph: {
    title: "About | Icepath",
    description:
      "Icepath exists to make powerful technology more useful and accessible to the businesses that need it most.",
    url: "https://icepath.ai/about",
    type: "website",
  },
};

const VALUES = [
  {
    icon: Eye,
    title: "Long-term thinking",
    text: "We build for the business you will be in five years, not for this quarter's launch announcement.",
  },
  {
    icon: Compass,
    title: "Simplicity",
    text: "If a business owner needs a translator to use the tool, the tool has failed. Plain language is a feature.",
  },
  {
    icon: HeartHandshake,
    title: "Usefulness",
    text: "Software earns its place by helping a real decision. Everything else is decoration.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible technology",
    text: "AI results are reported with their limits attached. We would rather understate a result than overpromise one.",
  },
];

const ROADMAP = [
  {
    title: "Icepath Intelligence — now",
    status: "First product",
    statusTone: "current" as const,
    text: "Website health, search performance, competitor position, and AI visibility for small and midsize businesses. Start with the free audit; ongoing monitoring follows.",
  },
  {
    title: "Business automation — later",
    status: "Future direction",
    statusTone: "future" as const,
    text: "Practical automation built on the same measurement: follow up on what the data shows, not on hunches. Direction only — nothing is promised or dated.",
  },
  {
    title: "Analytics — later",
    status: "Future direction",
    statusTone: "future" as const,
    text: "Deeper reporting that connects visibility to business outcomes, built only after the measurement foundation is proven with real customers.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Icepath"
        title="A clearer path to what's next."
        description={
          <>
            <p>
              Icepath exists to make powerful technology more useful and
              accessible to the businesses that need it most.
            </p>
            <p className="mt-4">
              We believe better decisions begin with better information. Our
              goal is to build practical tools that help businesses
              understand their opportunities, take meaningful action, and
              grow with confidence.
            </p>
          </>
        }
        footnote={
          <p className="text-sm font-semibold tracking-[0.18em] text-glacier">
            {TAGLINE}
          </p>
        }
      />

      <Section>
        <SectionHeading
          eyebrow="How we work"
          title="Four commitments that shape everything we build."
        />
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <li key={v.title} className="border-t border-line pt-6">
              <v.icon className="h-6 w-6 text-glacier" aria-hidden="true" />
              <h3 className="type-h3 mt-4 text-navy">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {v.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper" divided>
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            align="left"
            eyebrow="Where we are headed"
            title="One brand. Practical software, one product at a time."
          />
          <ul className="mt-10 divide-y divide-line border-t border-b border-line">
            {ROADMAP.map((r) => (
              <li
                key={r.title}
                className="flex flex-wrap items-baseline justify-between gap-2 py-6"
              >
                <div className="min-w-0">
                  <h3 className="font-semibold text-navy">{r.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-body">
                    {r.text}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide uppercase ${
                    r.statusTone === "current"
                      ? "bg-frost text-glacier"
                      : "bg-white text-muted ring-1 ring-line"
                  }`}
                >
                  {r.status}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Icepath is the parent brand. Intelligence is the first product.
            We expand when paying customers prove each step — not before.
          </p>
        </div>
      </Section>

      <section className="bg-white">
        <Container className="pt-0 pb-20 sm:pb-28">
          <div className="overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
            <h2 className="type-h2 mx-auto max-w-xl text-balance text-white">
              See where your business stands.
            </h2>
            <p className="type-lead mx-auto mt-4 max-w-xl text-ondark">
              Start with a free audit. No credit card required.
            </p>
            <div className="mt-8">
              <Button href="/audit" variant="onDark">
                Run Your Free Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
