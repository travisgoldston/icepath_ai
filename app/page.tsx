import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Compass,
  Eye,
  Globe,
  HelpCircle,
  ListChecks,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import DashboardMock from "@/components/DashboardMock";
import DashboardPreview from "@/components/DashboardPreview";
import {
  Button,
  Card,
  Container,
  Eyebrow,
  SectionHeading,
} from "@/components/ui";
import { SUPPORTING_COPY } from "@/lib/site";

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
    icon: Globe,
    title: "What is holding their website back",
    text: "Slow pages, missing descriptions, and unclear content quietly cost calls and form fills every week.",
  },
  {
    icon: TrendingUp,
    title: "How competitors are gaining visibility",
    text: "A competitor showing up first is not luck. It is usually a handful of fixable differences.",
  },
  {
    icon: Sparkles,
    title: "Whether they appear in AI-powered search",
    text: "Customers increasingly ask AI systems for recommendations. Most businesses have no idea what those systems say about them.",
  },
  {
    icon: ListChecks,
    title: "What they should prioritize next",
    text: "Everything cannot come first. Without a clear order, the important work loses to the urgent work.",
  },
];

const CAPABILITIES = [
  {
    icon: Search,
    title: "Search Visibility",
    text: "Understand organic search performance, discoverability, and opportunities — in plain language, not jargon.",
  },
  {
    icon: Globe,
    title: "Website Intelligence",
    text: "Identify technical issues, on-page problems, and website improvement opportunities, ordered by impact.",
  },
  {
    icon: BarChart3,
    title: "Competitive Insights",
    text: "Understand competitor positioning and discover opportunities to differentiate, using public signals only.",
  },
  {
    icon: Sparkles,
    title: "AI Visibility",
    text: "Explore how your business appears across selected AI discovery tests. Results are a small sample at a moment in time — we explain the limitations honestly, and never present a single AI answer as proof of how every system will respond.",
  },
];

const STEPS = [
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
      <section className="bg-paper">
        <Container className="pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Introducing Icepath Intelligence</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-navy sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              See where your business stands. Discover where it can go.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-slate-600">
              {SUPPORTING_COPY}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/audit">
                Run Your Free Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/intelligence" variant="secondary">
                Explore Intelligence
              </Button>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              No credit card required. Start with your website.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-5xl">
            <DashboardMock />
            <p className="mt-3 text-center text-xs text-slate-400">
              Demonstration dashboard with sample data for a fictional
              business. Not a measurement of any real website.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Problem / value proposition */}
      <section className="bg-white">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            title="Your next opportunity is closer than you think."
            description="Most business owners cannot answer five simple questions about how they show up online. Each unanswered question is a decision made in the dark."
          />
          <ul className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {UNKNOWNS.map((item) => (
              <li key={item.title}>
                <Card className="h-full p-6 transition-shadow hover:shadow-md">
                  <item.icon
                    className="h-6 w-6 text-glacier"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.text}
                  </p>
                </Card>
              </li>
            ))}
            <li>
              <Card className="flex h-full flex-col justify-between bg-navy p-6">
                <div>
                  <HelpCircle
                    className="h-6 w-6 text-brand"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-semibold text-white">
                    Sound familiar?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    A free audit answers all five — in minutes, in plain
                    language.
                  </p>
                </div>
                <Button href="/audit" variant="light" className="mt-6 w-full">
                  Run Your Free Audit
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Card>
            </li>
          </ul>
        </Container>
      </section>

      {/* 3. Capabilities */}
      <section className="border-y border-line bg-paper">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            eyebrow="Icepath Intelligence"
            title="Everything you need to see the bigger picture."
            description="Four views of the same question: how does your business show up online, and what should you do about it?"
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((cap) => (
              <li key={cap.title}>
                <Card className="group h-full p-6 transition-shadow hover:shadow-md">
                  <span className="inline-flex rounded-xl bg-frost p-3 transition-colors group-hover:bg-mist">
                    <cap.icon
                      className="h-6 w-6 text-glacier"
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="mt-4 font-semibold text-navy">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {cap.text}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. How it works */}
      <section id="how-it-works" className="scroll-mt-20 bg-white">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            eyebrow="How it works"
            title="From uncertainty to a clearer path forward."
          />
          <ol className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3">
            {STEPS.map((step) => (
              <li key={step.step} className="relative">
                <Card className="h-full p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.text}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 5. Interactive product preview */}
      <section className="border-y border-line bg-paper">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            eyebrow="Product preview"
            title="See the product before you commit to anything."
            description="An interactive preview of Icepath Intelligence. Select a section to explore. All figures are illustrative sample data."
          />
          <div className="mx-auto mt-12 max-w-5xl">
            <DashboardPreview />
          </div>
        </Container>
      </section>

      {/* 6. Differentiation */}
      <section className="bg-white">
        <Container className="py-16 sm:py-24">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow>Why Icepath</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-navy sm:text-4xl">
                Less guessing. Better decisions.
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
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
            <ul className="space-y-4">
              {DIFFERENTIATORS.map((d) => (
                <li key={d.title}>
                  <Card className="flex gap-4 p-6">
                    <span className="inline-flex shrink-0 rounded-xl bg-frost p-3">
                      <d.icon
                        className="h-5 w-5 text-glacier"
                        aria-hidden="true"
                      />
                    </span>
                    <span>
                      <h3 className="font-semibold text-navy">{d.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {d.text}
                      </p>
                    </span>
                  </Card>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-12 flex items-start gap-3 rounded-2xl border border-line bg-paper p-6">
            <Compass
              className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-slate-600">
              <span className="font-semibold text-navy">
                An honest promise:
              </span>{" "}
              Icepath never promises guaranteed rankings, traffic, leads, or
              AI recommendations. What it promises is a clearer picture of
              where you stand, and a sensible order for what to do next.
            </p>
          </div>
        </Container>
      </section>

      {/* 7. Final CTA */}
      <section className="bg-white pb-16 sm:pb-24">
        <Container>
          <div className="overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
              Find your next opportunity.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-300">
              Start with a clearer understanding of your online presence.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/audit" variant="light">
                Run Your Free Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/pricing" variant="ghostLight">
                See pricing
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
