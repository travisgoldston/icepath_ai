import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import WaitlistForm from "@/components/WaitlistForm";
import {
  Button,
  Card,
  PageHero,
  Section,
} from "@/components/ui";
import { ANALYZER_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, honest pricing. A free one-time visibility snapshot, and Icepath Intelligence for ongoing monitoring — coming soon.",
  openGraph: {
    title: "Pricing | Icepath",
    description:
      "A free visibility snapshot today, ongoing intelligence coming soon.",
    url: "https://icepath.ai/pricing",
    type: "website",
  },
};

const FREE_FEATURES = [
  "One-time website audit",
  "Basic SEO assessment",
  "Website health overview",
  "Limited recommendations",
  "No ongoing monitoring",
];

const GROWTH_FEATURES = [
  "Ongoing website analysis",
  "Search performance insights",
  "Historical reporting",
  "Competitor monitoring",
  "Expanded AI visibility testing",
  "Prioritized recommendations",
  "Automated reports",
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
      {features.map((f) => (
        <li key={f} className="flex items-start gap-3">
          <Check
            className={`mt-0.5 h-4 w-4 shrink-0 ${tone === "dark" ? "text-brand" : "text-glacier"}`}
            aria-hidden="true"
          />
          <span
            className={`text-sm leading-relaxed ${tone === "dark" ? "text-ondark" : "text-body"}`}
          >
            {f}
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
        title="Honest pricing. No surprises."
        description="Start free with a one-time snapshot of where your business stands. Ongoing monitoring comes next — at one plain price."
      >
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
          <Card className="flex flex-col p-7">
            <h2 className="text-lg font-semibold text-navy">
              Visibility Snapshot
            </h2>
            <p className="mt-1 text-sm text-muted">
              A one-time look at where you stand.
            </p>
            <p className="mt-5">
              <span className="text-4xl font-semibold tracking-tight text-navy">
                $0
              </span>
              <span className="ml-2 text-sm text-muted">one time</span>
            </p>
            <div className="mt-6 flex-1">
              <FeatureList features={FREE_FEATURES} />
            </div>
            <div className="mt-7">
              <Button href={ANALYZER_URL} external className="w-full">
                Run Your Free Audit on icepath.app
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <p className="mt-2 text-center text-xs leading-relaxed text-muted">
                The free audit runs today on the live Icepath analyzer at
                icepath.app.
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
              Ongoing monitoring and reporting.
            </p>
            <p className="mt-5">
              <span className="text-4xl font-semibold tracking-tight text-white">
                $79
              </span>
              <span className="ml-2 text-sm text-ondark">/ month</span>
            </p>
            <p className="mt-1 text-xs text-ondark-muted">
              Proposed price. Final pricing may change before launch.
            </p>
            <div className="mt-6 flex-1">
              <FeatureList features={GROWTH_FEATURES} tone="dark" />
            </div>
            <div className="mt-7">
              <WaitlistForm dark />
            </div>
          </Card>
        </div>
      </PageHero>

      <Section>
        <div className="mx-auto max-w-4xl rounded-2xl border border-line bg-white p-6 shadow-card">
          <h2 className="font-semibold text-navy">What is not ready yet</h2>
          <p className="mt-2 text-sm leading-relaxed text-body">
            Icepath Intelligence is under development. Ongoing monitoring,
            competitor tracking, historical reporting, and expanded AI
            visibility testing require backend work that is not finished.
            Nothing on this page connects to Google Search Console, Google
            Business Profile, Stripe, or any AI provider, and no payment
            method is accepted. The free snapshot above is the only working
            product today, and it runs on the live analyzer at icepath.app.
          </p>
          <p className="mt-3">
            <Button href="/audit" variant="secondary">
              Try the audit prototype
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </p>
        </div>
      </Section>
    </>
  );
}
