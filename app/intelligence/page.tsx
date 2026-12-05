import type { Metadata } from "next";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  FileText,
  History,
  ListChecks,
  Radar,
  Search,
  Users,
} from "lucide-react";
import DashboardMock from "@/components/DashboardMock";
import {
  AuditCta,
  Button,
  Card,
  ClosingBand,
  PageHero,
  SampleBadge,
  Section,
  SectionHeading,
} from "@/components/ui";
import { AUDIT_MICROCOPY } from "@/lib/site";
import {
  AI_VISIBILITY,
  HEALTH,
  SEARCH_TREND,
  TECHNICAL_ISSUES,
} from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Icepath Intelligence",
  description:
    "AI-powered business intelligence that shows small and midsize businesses where they stand online, what is holding them back, and what to do next.",
  openGraph: {
    title: "Icepath Intelligence",
    description:
      "See where your business stands online, uncover opportunities, and decide what to improve next.",
    url: "https://icepath.ai/intelligence",
    type: "website",
  },
};

const FEATURES = [
  {
    icon: Activity,
    title: "Website health scoring",
    text: "One overall score with the exact issues behind it — technical problems, on-page gaps, and speed — explained in plain language.",
  },
  {
    icon: Search,
    title: "Search performance insights",
    text: "Track how your business appears in organic search over time, and see which pages and searches deserve attention.",
  },
  {
    icon: BarChart3,
    title: "Competitor monitoring",
    text: "Compare your visibility with nearby competitors using public signals, and see where the gap is closable.",
  },
  {
    icon: Radar,
    title: "AI visibility testing",
    text: "Sample prompts run against selected AI systems, showing when your business is mentioned or recommended — with the sample size and limits stated every time.",
  },
  {
    icon: ListChecks,
    title: "Prioritized recommendations",
    text: "Every finding becomes an action, ordered by impact and effort, so the next step is never a guess.",
  },
  {
    icon: History,
    title: "Historical reporting",
    text: "The same checks, the same way, every week. A change in the score means a change in the website — not a change in the test.",
  },
];

const SMB_BENEFITS = [
  "Know where you stand without hiring an analyst or learning SEO.",
  "Spend the next dollar on the fix that matters most, not the loudest pitch.",
  "See whether the work you paid for is actually moving the number.",
  "Understand what AI systems say about your business before your customers do.",
];

const AGENCY_BENEFITS = [
  "Client-ready reports that explain findings in plain language.",
  "A consistent baseline across every client, measured the same way.",
  "Historical snapshots that make progress easy to show at renewal time.",
  "AI visibility testing you can add to existing reporting without new tooling.",
];

const EXAMPLE_REPORTS = [
  {
    icon: FileText,
    title: "Website Health Report",
    text: "Overall score, technical issues by severity, and the fixes that matter most — written for the business owner, not the developer.",
  },
  {
    icon: Search,
    title: "Search Performance Report",
    text: "A visibility trend over time, with the pages behind each movement. History is part of monitoring, which is still being built.",
  },
  {
    icon: Radar,
    title: "AI Visibility Report",
    text: "Prompt-by-prompt results showing mentions and recommendations, with the sample size and the limits stated on the page.",
  },
];

function ReportExcerpt({ title }: { title: string }) {
  if (title.startsWith("Website")) {
    const issue = TECHNICAL_ISSUES[0];
    return (
      <div className="mt-5 rounded-lg border border-line bg-paper p-4">
        <p className="flex items-baseline justify-between gap-3 text-sm">
          <span className="text-muted">Website health</span>
          <span className="font-semibold text-navy tabular-nums">
            {HEALTH.overall}
            <span className="text-xs font-medium text-muted">/100</span>
          </span>
        </p>
        <p className="mt-3 text-sm font-medium text-navy">{issue.title}</p>
        <p className="mt-0.5 text-xs text-muted">
          {issue.severity} · {issue.pages}
        </p>
      </div>
    );
  }
  if (title.startsWith("Search")) {
    const first = SEARCH_TREND[0];
    const last = SEARCH_TREND[SEARCH_TREND.length - 1];
    return (
      <div className="mt-5 rounded-lg border border-line bg-paper p-4">
        <p className="flex items-baseline justify-between gap-3 text-sm">
          <span className="text-muted">Search score</span>
          <span className="font-semibold text-navy tabular-nums">
            {HEALTH.search}
            <span className="text-xs font-medium text-muted">/100</span>
          </span>
        </p>
        <p className="mt-3 text-sm font-medium text-navy">
          Sample trend, {first} to {last}
        </p>
        <p className="mt-0.5 text-xs text-muted">Across 12 illustrated weeks</p>
      </div>
    );
  }
  return (
    <div className="mt-5 rounded-lg border border-line bg-paper p-4">
      <p className="text-sm font-medium text-navy">
        Mentioned in {AI_VISIBILITY.mentioned} of {AI_VISIBILITY.promptsTested}{" "}
        sample prompts
      </p>
      <p className="mt-1 text-sm text-body">
        Recommended in {AI_VISIBILITY.recommended}. Share of voice{" "}
        {AI_VISIBILITY.shareOfVoice}%.
      </p>
    </div>
  );
}

export default function IntelligencePage() {
  return (
    <>
      <PageHero
        eyebrow="Icepath Intelligence"
        title="Know where you stand. Decide what to do next."
        description="Icepath Intelligence turns website health, search performance, competitor position, and AI visibility into one clear picture — and a prioritized list of what to improve first."
        note="The free audit is available today. Ongoing monitoring is coming soon."
        actions={
          <>
            <AuditCta />
            <Button href="/pricing" variant="secondary">
              See pricing
            </Button>
          </>
        }
      >
        <div className="mx-auto mt-12 max-w-5xl">
          <DashboardMock />
          <p className="mt-3 text-center text-xs text-muted">
            Demonstration dashboard with sample data for a fictional
            business.
          </p>
        </div>
      </PageHero>

      <Section>
        <SectionHeading
          eyebrow="What it covers"
          title="One picture of the business."
          description="What ongoing monitoring is being built to track, measured the same way every week. The free audit covers the first checks today."
        />
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.title} className="border-t border-line pt-6">
              <f.icon className="h-6 w-6 text-glacier" aria-hidden="true" />
              <h3 className="type-h3 mt-4 text-navy">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                {f.text}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Availability: what exists today vs. what is coming. This
          replaces the duplicated How-it-works steps, which repeat the
          homepage section word for word. */}
      <Section tone="paper" divided>
        <SectionHeading
          eyebrow="Availability"
          title="Start today. Monitoring follows."
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-4 md:grid-cols-2">
          <Card className="flex flex-col p-7">
            <h3 className="text-lg font-semibold text-navy">
              Available today: the free audit
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
              The live analyzer scores your website now — SEO Health and
              AI Readiness, every check explained, results on screen. No
              email, no account, no credit card.
            </p>
            <div className="mt-6">
              <AuditCta className="w-full" />
            </div>
          </Card>
          <Card className="flex flex-col p-7">
            <h3 className="text-lg font-semibold text-navy">
              Coming soon: ongoing monitoring
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
              The same checks, repeated weekly, with competitor tracking
              and historical reporting. Under development — no payment is
              accepted and no launch date is promised.
            </p>
            <div className="mt-6">
              <Button href="/pricing" variant="secondary" className="w-full">
                See pricing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Example reports"
          title="Reports you can actually read."
          description="Every report is built for the person who has to act on it. Sample layouts with demonstration data."
        />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {EXAMPLE_REPORTS.map((r) => (
            <li key={r.title}>
              <Card className="flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <r.icon className="h-6 w-6 text-glacier" aria-hidden="true" />
                  <SampleBadge />
                </div>
                <h3 className="mt-4 font-semibold text-navy">{r.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
                  {r.text}
                </p>
                <ReportExcerpt title={r.title} />
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="paper" divided>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Building2 className="h-6 w-6 text-glacier" aria-hidden="true" />
            <h2 className="type-h2 mt-4 text-navy">
              Built for business owners
            </h2>
            <p className="mt-3 leading-relaxed text-body">
              You run a business, not a marketing department. Intelligence
              is written for you.
            </p>
            <ul className="mt-6 space-y-3">
              {SMB_BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-body">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Users className="h-6 w-6 text-glacier" aria-hidden="true" />
            <h2 className="type-h2 mt-4 text-navy">
              Useful for agencies and consultants
            </h2>
            <p className="mt-3 leading-relaxed text-body">
              For independent SEO consultants, freelancers, and boutique
              agencies who need honest measurement they can stand behind.
            </p>
            <ul className="mt-6 space-y-3">
              {AGENCY_BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-body">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <ClosingBand
        title="Start with a clearer picture."
        description="Run a free audit of your website."
        note={AUDIT_MICROCOPY}
      >
        <AuditCta variant="onDark" />
      </ClosingBand>
    </>
  );
}
