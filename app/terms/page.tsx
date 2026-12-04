import type { Metadata } from "next";
import { Scale } from "lucide-react";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Draft terms of service for Icepath. Requires legal review before publication.",
  openGraph: {
    title: "Terms of Service | Icepath",
    description: "Draft terms of service. Requires legal review.",
    url: "https://icepath.ai/terms",
    type: "website",
  },
};

const SECTIONS = [
  {
    title: "Acceptance of terms",
    body: "Placeholder text. State that using the website or product means accepting these terms, and what happens if a user does not accept them.",
  },
  {
    title: "The service",
    body: "Placeholder text. Describe the service accurately: a free website audit demonstration, and — once launched — an ongoing monitoring subscription. State what the service does and does not do, including that it never guarantees rankings, traffic, leads, or AI recommendations.",
  },
  {
    title: "Free audit",
    body: "Placeholder text. Describe the free audit: one-time, no payment required, results are informational, and sample or demonstration results are labeled as such.",
  },
  {
    title: "Accounts and access",
    body: "Placeholder text. Describe account creation, sign-in, eligibility, and the account holder's responsibility for keeping credentials safe. To be completed when authentication exists.",
  },
  {
    title: "Subscriptions and billing",
    body: "Placeholder text. Describe pricing, billing cycle, renewal, cancellation, and refunds for the paid plan. To be completed when Stripe or another payment processor is connected. No payment is accepted today.",
  },
  {
    title: "Acceptable use",
    body: "Placeholder text. Describe prohibited uses: submitting websites the user has no right to analyze, abuse of the service, attempts to disrupt the service, and unlawful use.",
  },
  {
    title: "Intellectual property",
    body: "Placeholder text. State who owns the website content, reports, and software, and what license — if any — users receive to use reports for their own business.",
  },
  {
    title: "Disclaimers",
    body: "Placeholder text. State that audit results and recommendations are informational, that search and AI results change constantly, and that no outcome is guaranteed.",
  },
  {
    title: "Limitation of liability",
    body: "Placeholder text. To be drafted by counsel. Do not publish liability caps or exclusions without legal review.",
  },
  {
    title: "Changes to these terms",
    body: "Placeholder text. Describe how changes are communicated and when they take effect.",
  },
  {
    title: "Governing law",
    body: "Placeholder text. To be set by counsel based on where Icepath is organized and operates.",
  },
];

export default function TermsPage() {
  return (
    <section className="bg-white">
      <Container className="max-w-3xl py-14 sm:py-20">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <p className="flex items-start gap-2.5 text-sm leading-relaxed text-amber-900">
            <Scale className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="font-semibold">
                DRAFT — requires legal review.
              </span>{" "}
              This page is placeholder content. It is not a valid terms of
              service and must be reviewed by a qualified attorney before
              Icepath accepts paying customers.
            </span>
          </p>
        </div>

        <h1 className="mt-10 text-4xl font-semibold tracking-tight text-navy">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Last updated: not yet published. Effective date to be set on legal
          approval.
        </p>

        <div className="mt-10 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.title}>
              <h2 className="text-lg font-semibold text-navy">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {s.body}
              </p>
              <p className="mt-2 text-xs font-semibold tracking-wide text-amber-700 uppercase">
                Requires legal review
              </p>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
