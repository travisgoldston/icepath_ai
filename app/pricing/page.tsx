import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import IntelligenceNotice from "@/components/IntelligenceNotice";
import { AuditCta, Button, Card, PageHero, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "The website audit is free. Icepath Intelligence, the ongoing monitoring product, is proposed at $79 a month and is not for sale yet.",
  openGraph: {
    title: "Pricing | Icepath",
    description:
      "A free audit today. One proposed monthly price for monitoring, which is not open yet.",
    url: "https://icepath.ai/pricing",
    type: "website",
  },
};

const FREE_FEATURES = [
  "SEO Health and AI Readiness scores",
  "On-page and technical checks",
  "Plain-language findings",
  "Fixes ordered by impact",
  "Results on screen — nothing to install",
];

const GROWTH_FEATURES = [
  "The same checks, repeated over time",
  "Search performance over time",
  "Historical reporting",
  "Competitor monitoring from public signals",
  "Broader AI visibility testing, with the sample size stated",
  "Recommendations ordered by impact and effort",
];

function FeatureList({
  features,
  tone = "light",
}: {
  features: string[];
  tone?: "light" | "dark";
}) {
  return (
    <ul className="space-y-3">
      {features.map((feature) => (
        <li key={feature} className="flex items-start gap-3">
          <Check
            className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "dark" ? "text-brand" : "text-glacier"}`}
            aria-hidden="true"
          />
          <span
            className={`text-sm leading-relaxed ${tone === "dark" ? "text-ondark" : "text-body"}`}
          >
            {feature}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="A free audit. One price when monitoring launches."
        description="Start with a one-time look at a public page. Ongoing monitoring has a single proposed monthly price — and it is not for sale yet."
      >
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 text-left md:grid-cols-2">
          <Card className="flex flex-col p-7">
            <h2 className="text-lg font-semibold text-navy">Free audit</h2>
            <p className="mt-1 text-sm text-muted">
              One scan of a public page. No monitoring and no account.
            </p>
            <p className="mt-5">
              <span className="text-4xl font-semibold tracking-tight text-navy">
                $0
              </span>
            </p>
            <div className="mt-6 flex-1">
              <FeatureList features={FREE_FEATURES} />
            </div>
            <div className="mt-7">
              <AuditCta className="w-full" />
              <p className="mt-2 text-center text-xs leading-relaxed text-muted">
                Runs today at icepath.app. No email and no account.
              </p>
            </div>
          </Card>

          <Card tone="navy" className="flex flex-col p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-white">
                Icepath Intelligence
              </h2>
              <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-brand uppercase ring-1 ring-inset ring-white/15">
                Coming soon
              </span>
            </div>
            <p className="mt-1 text-sm text-ondark">
              Ongoing monitoring for owners who want the picture kept current.
            </p>
            <p className="mt-5">
              <span className="text-4xl font-semibold tracking-tight text-white">
                $79
              </span>
              <span className="ml-2 text-sm text-ondark">/ month</span>
            </p>
            <p className="mt-1 text-xs text-ondark-muted">
              Proposed price. It may change before launch. No payment is
              accepted today.
            </p>
            <div className="mt-6 flex-1">
              <FeatureList features={GROWTH_FEATURES} tone="dark" />
            </div>
            <div className="mt-7">
              <IntelligenceNotice dark />
            </div>
          </Card>
        </div>
      </PageHero>

      <Section>
        <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-lg font-semibold text-navy">Available today</h2>
            <p className="mt-2 text-sm leading-relaxed text-body">
              The free audit scores one public page and shows SEO Health, AI
              Readiness, and a prioritized list of fixes on screen. It runs
              on the live analyzer at icepath.app.
            </p>
            <p className="mt-4">
              <Button href="/audit" variant="secondary">
                See a sample audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-navy">Still being built</h2>
            <p className="mt-2 text-sm leading-relaxed text-body">
              Ongoing monitoring, competitor tracking, historical reporting,
              and broader AI visibility testing are not finished. This site
              does not connect to Google Search Console, Google Business
              Profile, Stripe, or any AI provider.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
