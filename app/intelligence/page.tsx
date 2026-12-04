import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  FileText,
  Globe,
  History,
  ListChecks,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import DashboardMock from "@/components/DashboardMock";
import {
  Button,
  Card,
  Container,
  Eyebrow,
  SampleBadge,
  SectionHeading,
} from "@/components/ui";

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
    icon: Globe,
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
    icon: Sparkles,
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
    text: "Overall score, technical issues by severity, and the five fixes that matter most — written for the business owner, not the developer.",
  },
  {
    icon: Search,
    title: "Search Performance Report",
    text: "Visibility trend, tracked searches, and local pack presence over time, with the pages behind each movement.",
  },
  {
    icon: Sparkles,
    title: "AI Visibility Report",
    text: "Prompt-by-prompt results showing mentions, recommendations, and cited sources, with sample size and methodology stated on every page.",
  },
];

export default function IntelligencePage() {
  return (
    <>
      <section className="bg-paper">
        <Container className="pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Icepath Intelligence</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-navy sm:text-5xl">
              Know where you stand. Decide what to do next.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-slate-600">
              Icepath Intelligence turns website health, search performance,
              competitor position, and AI visibility into one clear picture —
              and a prioritized list of what to improve first.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/audit">
                Run Your Free Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/pricing" variant="secondary">
                See pricing
              </Button>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-5xl">
            <DashboardMock />
            <p className="mt-3 text-center text-xs text-slate-400">
              Demonstration dashboard with sample data for a fictional
              business.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            eyebrow="What it does"
            title="Four views. One clear picture."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <li key={f.title}>
                <Card className="h-full p-6">
                  <span className="inline-flex rounded-xl bg-frost p-3">
                    <f.icon className="h-6 w-6 text-glacier" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-semibold text-navy">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {f.text}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-paper">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            eyebrow="How it works"
            title="From uncertainty to a clearer path forward."
          />
          <ol className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Enter Your Website",
                text: "Start with your business website. No setup, no code, no credit card.",
              },
              {
                step: "2",
                title: "Discover Your Opportunities",
                text: "Review an understandable assessment of website health and online visibility.",
              },
              {
                step: "3",
                title: "Take Action",
                text: "Get prioritized recommendations that help you decide what to improve next.",
              },
            ].map((s) => (
              <li key={s.step}>
                <Card className="h-full p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                    {s.step}
                  </span>
                  <h3 className="mt-4 font-semibold text-navy">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {s.text}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            eyebrow="Example reports"
            title="Reports you can actually read."
            description="Every report is built for the person who has to act on it. Sample layouts with demonstration data."
          />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {EXAMPLE_REPORTS.map((r) => (
              <li key={r.title}>
                <Card className="h-full p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex rounded-xl bg-frost p-3">
                      <r.icon
                        className="h-6 w-6 text-glacier"
                        aria-hidden="true"
                      />
                    </span>
                    <SampleBadge />
                  </div>
                  <h3 className="mt-4 font-semibold text-navy">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {r.text}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-paper">
        <Container className="py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <span className="inline-flex rounded-xl bg-frost p-3">
                <Building2 className="h-6 w-6 text-glacier" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                Built for business owners
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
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
                    <span className="text-sm leading-relaxed text-slate-600">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="inline-flex rounded-xl bg-frost p-3">
                <Users className="h-6 w-6 text-glacier" aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                Useful for agencies and consultants
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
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
                    <span className="text-sm leading-relaxed text-slate-600">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-16 sm:pb-24">
        <Container>
          <div className="overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
              Start with a clearer picture.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-300">
              Run a free audit of your website. No credit card required.
            </p>
            <div className="mt-8">
              <Button href="/audit" variant="light">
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
