import type { Metadata } from "next";
import { Scale } from "lucide-react";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Draft privacy policy for Icepath. Requires legal review before publication.",
  openGraph: {
    title: "Privacy Policy | Icepath",
    description: "Draft privacy policy. Requires legal review.",
    url: "https://icepath.ai/privacy",
    type: "website",
  },
};

const SECTIONS = [
  {
    title: "Information we collect",
    body: "Placeholder text. Describe what information the website and product collect: website addresses submitted for audits, contact details from forms, and any analytics data. Specify what is collected, and what is never collected.",
  },
  {
    title: "How we use information",
    body: "Placeholder text. Describe each purpose: running audits, responding to messages, improving the product, and meeting legal obligations. State plainly that audit data is never sold.",
  },
  {
    title: "What we share",
    body: "Placeholder text. List any service providers (hosting, analytics, email) and what each receives. If no third parties receive data today, say so.",
  },
  {
    title: "Data retention",
    body: "Placeholder text. State how long audit results, form submissions, and account data are kept, and how a person can ask for deletion.",
  },
  {
    title: "Cookies and analytics",
    body: "Placeholder text. Describe any cookies or analytics tools in use, what they measure, and how a visitor can opt out.",
  },
  {
    title: "Your rights",
    body: "Placeholder text. Describe access, correction, and deletion rights, and how to exercise them, including any jurisdiction-specific rights that apply.",
  },
  {
    title: "Security",
    body: "Placeholder text. Describe the security measures in place, stated honestly and without exaggeration.",
  },
  {
    title: "Changes to this policy",
    body: "Placeholder text. Describe how changes are communicated and when they take effect.",
  },
  {
    title: "Contact",
    body: "Placeholder text. Provide a working contact method for privacy questions once one exists. Do not publish an address that is not monitored.",
  },
];

export default function PrivacyPage() {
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
              This page is placeholder content. It is not a valid privacy
              policy and must be reviewed by a qualified attorney before
              Icepath collects personal data or launches a paid product.
            </span>
          </p>
        </div>

        <h1 className="mt-10 text-4xl font-semibold tracking-tight text-navy">
          Privacy Policy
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
