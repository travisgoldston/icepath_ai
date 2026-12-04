import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  Gauge,
  ListChecks,
  Radar,
  Search,
  TrendingUp,
} from "lucide-react";
import DashboardMock from "@/components/DashboardMock";
import DashboardPreview from "@/components/DashboardPreview";
import {
  AuditCta,
  Button,
  Container,
  Eyebrow,
  PageHero,
  Section,
  SectionHeading,
} from "@/components/ui";
import { AUDIT_MICROCOPY, SUPPORTING_COPY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Icepath | BUILD WHAT'S NEXT.",
  description: SUPPORTING_COPY,
  openGraph: {
    title: "Icepath | BUILD WHAT'S NEXT.",
    description: SUPPORTING_COPY,
    url: "https://icepath.ai/",
    type: "website",
  },
};

const UNKNOWNS = [
  {
    icon: Search,
    title: "How customers discover them online",
    text: "Search, maps, reviews, and AI answers all send customers somewhere. Most owners only see a fraction of it.",
  },
  {
    icon: Gauge,
    title: "What is holding their website back",
    text: "Slow pages, missing descriptions, and unclear content quietly cost calls and form fills every week.",
  },
  {
    icon: TrendingUp,
    title: "How competitors are gaining visibility",
    text: "A competitor showing up first is not luck. It is usually a handful of fixable differences.",
  },
  {
    icon: Radar,
    title: "Whether they appear in AI-powered search",
    text: "Customers increasingly ask AI systems for recommendations. Most businesses have no idea what those systems say about them.",
  },
  {
    icon: ListChecks,
    title: "What they should prioritize next",
    text: "Everything cannot come first. Without a clear order, the important work loses to the urgent work.",
  },
];

/**
 * What the live analyzer actually checks, verified against the
 * analyzer rulebook: classic on-page and technical checks, search
 * presentation checks, and AI-readiness checks. Nothing here is
 * promised for the coming-soon monitoring product.
 */
const AUDIT_CHECKS = [
  {
    icon: Gauge,
    title: "Website health",
    text: "The technical basics: secure connection, page titles and descriptions, headings in order, mobile setup, and whether the page loads cleanly.",
  },
  {
    icon: Search,
    title: "Search visibility",
    text: "How the page presents itself to search engines: structured data, sitemap, internal links, image descriptions, and how much useful content the page holds.",
  },
  {
    icon: Radar,
    title: "AI readiness",
    text: "Whether AI systems can find, read, and cite the business: AI crawler access in robots.txt, llms.txt, business schema, and answer-ready content.",
  },
  {
    icon: ListChecks,
    title: "Prioritized recommendations",
    text: "Every check comes with a plain-language fix, ordered by impact — plus two scores: SEO Health and AI Readiness.",
  },
];

const STEPS = [
  {
    step: "1",
    title: "Enter Your Website",
    text: "Type in your website address. No account, no email, no credit card.",
  },
  {
    step: "2",
    title: "See Your Results",
    text: "Two scores — SEO Health and AI Readiness — with every check explained in plain language, on screen.",
  },
  {
    step: "3",
    title: "Take Action",
    text: "A prioritized list of fixes, ordered by impact, with a PDF report you can keep or hand to whoever runs your website.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Eye,
    title: "Clarity",
    text: "Complicated performance data becomes a clear picture of where your business stands — and why.",
  },
  {
    icon: ListChecks,
    title: "Prioritization",
    text: "Every recommendation is ordered by impact and effort, so the next step is obvious.",
  },
  {
    icon: CheckCircle2,
    title: "Practical action",
    text: "Advice you can hand to whoever maintains your website, written for business owners, not technicians.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <PageHero
        eyebrow="Introducing Icepath Intelligence"
        title="See where your business stands. Discover where it can go."
        description={SUPPORTING_COPY}
        size="display"
        note={AUDIT_MICROCOPY}
        actions={
          <>
            <AuditCta size="lg" />
            <Button href="/intelligence" variant="secondary">
              Explore Intelligence
            </Button>
          </>
        }
      >
        <div className="mx-auto mt-12 max-w-5xl">
          <DashboardMock />
          <p className="mt-3 text-center text-xs text-muted">
            Demonstration dashboard with sample data for a fictional
            business. Not a measurement of any real website.{" "}
            <Link
              href="/audit"
              className="font-medium text-glacier underline decoration-mist underline-offset-2 hover:text-deep"
            >
              See a sample audit
            </Link>
            .
          </p>
        </div>
      </PageHero>

      {/* 2. Problem / value proposition */}
      <Section>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <h2 className="type-h2 text-balance text-navy">
              Your next opportunity is closer than you think.
            </h2>
          </div>
          <p className="type-lead text-pretty text-body">
            Most business owners cannot answer five simple questions about
            how they show up online. Each unanswered question is a decision
            made in the dark.
          </p>
        </div>
        <ol className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {UNKNOWNS.map((item, i) => (
            <li key={item.title} className="border-t border-line pt-5">
              <p className="flex items-center gap-3">
                <span className="text-sm font-semibold text-glacier tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <item.icon
                  className="h-5 w-5 text-glacier"
                  aria-hidden="true"
                />
              </p>
              <h3 className="type-h3 mt-3 text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl bg-navy px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="type-h3 text-white">Sound familiar?</h3>
            <p className="mt-1 text-sm leading-relaxed text-ondark">
              A free audit answers all five — in plain language, with your
              results on screen.
            </p>
          </div>
          <AuditCta variant="onDark" className="shrink-0" />
        </div>
      </Section>

      {/* 3. What the free audit checks (methodology + limits) */}
      <Section tone="paper" divided>
        <SectionHeading
          eyebrow="The free audit"
          title="What the free audit checks."
          description="The live analyzer reads your public page and scores it against a fixed checklist — the same checks, the same way, for every website. No account, no email, nothing to install."
        />
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {AUDIT_CHECKS.map((check) => (
            <li key={check.title} className="border-t-2 border-navy pt-6">
              <check.icon
                className="h-6 w-6 text-glacier"
                aria-hidden="true"
              />
              <h3 className="type-h3 mt-4 text-navy">{check.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {check.text}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex items-start gap-3 rounded-2xl border border-line bg-white p-6">
          <Compass
            className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
            aria-hidden="true"
          />
          <div className="text-sm leading-relaxed text-body">
            <p>
              <span className="font-semibold text-navy">
                How to read the results:
              </span>{" "}
              the scores measure your page against widely used best
              practices at the time of the scan. They are guidance, not a
              prediction — results depend on Google, the AI platforms, your
              market, and your competition, and no tool can promise
              rankings, traffic, or citations. AI answers also change from
              day to day, so treat any single AI result as a moment in
              time, not a verdict.
            </p>
            <p className="mt-3">
              <span className="font-semibold text-navy">
                What happens next:
              </span>{" "}
              enter your website address and your results appear on
              screen. Nothing is emailed to you, because nothing is asked
              of you — and no follow-up is possible, because no contact
              details are collected.
            </p>
          </div>
        </div>
        <div className="mt-8 text-center">
          <AuditCta size="lg" />
          <p className="mt-3 text-sm text-muted">{AUDIT_MICROCOPY}</p>
        </div>
      </Section>

      {/* 4. How it works */}
      <Section id="how-it-works">
        <SectionHeading
          eyebrow="How it works"
          title="From uncertainty to a clearer path forward."
        />
        <div className="relative mx-auto mt-14 max-w-5xl">
          <span
            className="absolute top-[18px] right-[16%] left-[16%] hidden h-px bg-line md:block"
            aria-hidden="true"
          />
          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((step) => (
              <li key={step.step}>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white ring-4 ring-white">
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
      </Section>

      {/* 5. Interactive product preview */}
      <Section tone="paper" divided>
        <SectionHeading
          eyebrow="Product preview"
          title="See the product before you commit to anything."
          description="An interactive preview of Icepath Intelligence, the ongoing monitoring now being built. All figures are illustrative sample data. The free audit gives you the first version of this picture today."
        />
        <div className="mx-auto mt-12 max-w-5xl">
          <DashboardPreview />
        </div>
        <div className="mt-10 text-center">
          <AuditCta size="lg" />
          <p className="mt-3 text-sm text-muted">
            See your own numbers. {AUDIT_MICROCOPY}
          </p>
        </div>
      </Section>

      {/* 6. Differentiation */}
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>Why Icepath</Eyebrow>
            <h2 className="type-h2 mt-3 text-balance text-navy">
              Less guessing. Better decisions.
            </h2>
            <p className="type-lead mt-4 text-pretty text-body">
              Icepath is built to translate complicated digital performance
              information into clear business recommendations. You should
              never need a translator to understand your own website.
            </p>
            <div className="mt-6">
              <Button href="/intelligence" variant="secondary">
                Explore Intelligence
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
          <ul className="divide-y divide-line border-t border-b border-line">
            {DIFFERENTIATORS.map((d) => (
              <li key={d.title} className="flex gap-4 py-6 first:pt-5 last:pb-5">
                <d.icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
                  aria-hidden="true"
                />
                <span>
                  <h3 className="font-semibold text-navy">{d.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    {d.text}
                  </p>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-12 flex items-start gap-3 rounded-2xl border border-line bg-paper p-6">
          <Compass
            className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
            aria-hidden="true"
          />
          <p className="text-sm leading-relaxed text-body">
            <span className="font-semibold text-navy">
              An honest promise:
            </span>{" "}
            Icepath makes no promises about rankings, traffic, leads, or
            AI recommendations. What it promises is a clearer picture of
            where you stand, and a sensible order for what to do next.
          </p>
        </div>
      </Section>

      {/* 7. Final CTA */}
      <section className="bg-white">
        <Container className="pt-0 pb-20 sm:pb-28">
          <div className="overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
            <h2 className="type-h2 mx-auto max-w-xl text-balance text-white">
              Find your next opportunity.
            </h2>
            <p className="type-lead mx-auto mt-4 max-w-xl text-ondark">
              Start with a clearer understanding of your online presence.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <AuditCta variant="onDark" />
              <Button href="/audit" variant="ghostOnDark">
                See a sample audit
              </Button>
            </div>
            <p className="mt-4 text-sm text-ondark-muted">
              {AUDIT_MICROCOPY}
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
