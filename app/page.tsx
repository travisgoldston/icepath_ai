import type { Metadata } from "next";
import Link from "next/link";
import DashboardMock from "@/components/DashboardMock";
import DashboardPreview from "@/components/DashboardPreview";
import {
  AuditCta,
  Button,
  ClosingBand,
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";
import { AUDIT_MICROCOPY, SUPPORTING_COPY, TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Icepath | BUILD WHAT'S NEXT." },
  description: SUPPORTING_COPY,
  openGraph: {
    title: "Icepath | BUILD WHAT'S NEXT.",
    description: SUPPORTING_COPY,
    url: "https://icepath.ai/",
    type: "website",
  },
};

const TODAY = [
  {
    title: "Website health",
    text: "Secure connection, titles, headings, mobile setup, and whether the page loads cleanly.",
  },
  {
    title: "Search visibility",
    text: "How the page presents itself to search: structure, links, image descriptions, and how much useful content it holds.",
  },
  {
    title: "AI readiness",
    text: "Whether AI systems can find and read the business, including how the site introduces itself.",
  },
  {
    title: "A clear order",
    text: "Every check includes a plain-language fix, ordered by impact. Two scores: SEO Health and AI Readiness.",
  },
];

const COMING = [
  {
    title: "Search over time",
    text: "The same search picture, kept week to week, so a change in the number means a change in the website.",
  },
  {
    title: "Competitors",
    text: "Where nearby businesses are easier to find. Public signals only — never private data.",
  },
  {
    title: "AI answer checks",
    text: "A stated sample of prompts, with the sample size and the limits printed on every result.",
  },
  {
    title: "A record you can keep",
    text: "Historical reports you can compare, share, or hand to whoever runs the website.",
  },
];

const STEPS = [
  {
    step: "1",
    title: "Enter your website",
    text: "Type the address. No account, no email, and no payment.",
  },
  {
    step: "2",
    title: "Read your results",
    text: "SEO Health and AI Readiness, with every check explained in plain language, on screen.",
  },
  {
    step: "3",
    title: "Decide what is next",
    text: "A short list of fixes, ordered by impact, written for you or the person who maintains the site.",
  },
];

const DIFFERENTIATORS = [
  {
    title: "Clarity",
    text: "A complicated website becomes a clear picture of where the business stands, and why.",
  },
  {
    title: "Prioritization",
    text: "Recommendations are ordered by impact and effort, so the next step is obvious.",
  },
  {
    title: "Practical action",
    text: "Advice written for the owner, in language you can hand to whoever looks after the site.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <svg
          className="pointer-events-none absolute top-10 right-8 hidden h-40 w-64 xl:block"
          viewBox="0 0 256 160"
          fill="none"
          aria-hidden="true"
        >
          <path d="M4 132 H252" stroke="white" strokeOpacity="0.22" />
          <path
            d="M118 132 L150 68 L176 44 L206 86 L236 132 Z"
            fill="white"
            fillOpacity="0.08"
          />
          <path
            d="M164 132 L188 92 L214 132 Z"
            fill="white"
            fillOpacity="0.12"
          />
          <path
            d="M2 34 C58 30 78 78 132 76 C186 74 204 32 246 46"
            stroke="white"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <circle cx="204" cy="40" r="3.5" fill="white" fillOpacity="0.9" />
        </svg>

        <Container className="relative pt-16 pb-16 sm:pt-24 sm:pb-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.22em] text-frost">
              {TAGLINE}
            </p>
            <span
              className="mt-5 block h-px w-10 bg-white/50"
              aria-hidden="true"
            />
            <h1 className="type-display mt-6 text-balance text-white">
              See where your business stands. Discover where it can go.
            </h1>
            <p className="type-lead mt-5 max-w-2xl text-pretty text-ondark">
              {SUPPORTING_COPY}
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <AuditCta size="lg" variant="onDark" />
              <Button href="/intelligence" variant="ghostOnDark" size="lg">
                Explore Intelligence
              </Button>
            </div>
            <p className="mt-4 text-sm text-ondark-muted">{AUDIT_MICROCOPY}</p>
          </div>

          <div className="mt-12">
            <DashboardMock />
            <p className="mt-3 text-sm text-ondark-muted">
              Demonstration of Icepath Intelligence with sample data for a
              fictional business. Not a measurement of any real website.{" "}
              <Link
                href="/audit"
                className="font-medium text-white underline decoration-white/40 underline-offset-2 hover:decoration-white"
              >
                See a sample audit
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <h2 className="type-h2 text-balance text-navy">
            A clearer picture of the business.
          </h2>
          <p className="type-lead text-pretty text-body">
            The free audit answers what an owner can act on today. History,
            competitors, and a record over time are what Intelligence is
            being built to add.
          </p>
        </div>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h3 className="text-xs font-semibold tracking-[0.16em] text-deep uppercase">
              Today, in the free audit
            </h3>
            <ol className="mt-6">
              {TODAY.map((item, i) => (
                <li key={item.title} className="border-t border-line py-5">
                  <p className="text-sm font-semibold text-deep tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h4 className="mt-2 text-lg font-semibold text-navy">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-deep uppercase">
              Coming with Intelligence
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-body">
              Ongoing monitoring is still being built. It is not for sale,
              and no payment is accepted.
            </p>
            <ul className="mt-6 space-y-5">
              {COMING.map((item) => (
                <li key={item.title}>
                  <h4 className="font-semibold text-navy">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section id="how-it-works" tone="paper" divided>
        <SectionHeading
          eyebrow="How it works"
          title="From a website address to a clearer path."
        />
        <div className="relative mx-auto mt-14 max-w-5xl">
          <span
            className="absolute top-[18px] right-[16%] left-[16%] hidden h-px bg-line md:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((step) => (
              <li key={step.step}>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white ring-4 ring-paper">
                  {step.step}
                </span>
                <h3 className="type-h3 mt-4 text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto mt-14 max-w-2xl text-left">
          <h3 className="font-semibold text-navy">How to read the scores</h3>
          <p className="mt-2 text-sm leading-relaxed text-body">
            The scores compare the page with widely used best practices at
            the moment of the scan. They are guidance, not a prediction.
            Rankings, traffic, and AI citations depend on search engines, the
            AI platforms, the market, and the competition. Nothing is emailed,
            because no contact details are collected.
          </p>
        </div>
        <div className="mt-8 text-center">
          <AuditCta size="lg" />
          <p className="mt-3 text-sm text-muted">{AUDIT_MICROCOPY}</p>
        </div>
      </Section>

      <Section>
        <SectionHeading
          align="left"
          eyebrow="Icepath Intelligence"
          title="The monitoring view, shown with sample data."
          description="This is the product being built: one place to watch website health, search, competitors, and AI visibility. Every figure belongs to a fictional company, Acme Plumbing & Heating. The free audit is the part you can run today."
        />
        <div className="mt-12">
          <DashboardPreview />
        </div>
        <div className="mt-8">
          <Button href="/pricing" variant="secondary">
            See pricing
          </Button>
        </div>
      </Section>

      <Section tone="paper" divided>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Why Icepath</Eyebrow>
            <h2 className="type-h2 mt-3 text-balance text-navy">
              Less guessing. Better decisions.
            </h2>
            <p className="type-lead mt-4 text-pretty text-body">
              The work is to turn a complicated online presence into a
              decision an owner can make. You should not need a translator
              to understand your own website.
            </p>
          </div>
          <ul className="divide-y divide-line border-t border-b border-line">
            {DIFFERENTIATORS.map((item) => (
              <li key={item.title} className="py-6 first:pt-5 last:pb-5">
                <h3 className="font-semibold text-navy">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-body">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 max-w-2xl text-sm leading-relaxed text-body">
          <span className="font-semibold text-navy">An honest limit. </span>
          Icepath does not promise rankings, traffic, leads, or AI
          recommendations. It shows where you stand, and a sensible order
          for what to do next.
        </p>
      </Section>

      <ClosingBand
        title="Find your next opportunity."
        description="Start with a free audit of your website. The results stay on screen."
        note={AUDIT_MICROCOPY}
      >
        <AuditCta variant="onDark" />
        <Button href="/audit" variant="ghostOnDark">
          See a sample audit
        </Button>
      </ClosingBand>
    </>
  );
}
