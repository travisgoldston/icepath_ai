import type { Metadata } from "next";
import { Info } from "lucide-react";
import AuditFlow from "@/components/AuditFlow";
import { AuditCta, Button, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Sample Audit",
  description:
    "Preview the Icepath audit experience with clearly labeled sample data. For a real analysis of your website, run the free live analyzer — no email, no account.",
  openGraph: {
    title: "Sample Audit | Icepath",
    description:
      "A demonstration of the audit experience using sample data. The live analyzer measures your real website.",
    url: "https://icepath.ai/audit",
    type: "website",
  },
};

export default function AuditPage() {
  return (
    <PageHero
      eyebrow="Sample audit · Demonstration"
      title="See a sample audit before you run yours."
      description="This page previews the audit experience with clearly labeled sample data. Nothing here fetches or measures a website. For a real analysis of your own site, run the live analyzer."
      actions={
        <>
          <AuditCta label="Run the Real Audit" size="lg" />
          <Button href="#sample-audit" variant="secondary" size="lg">
            See the sample below
          </Button>
        </>
      }
      note="Free · No email · No account · Results on screen."
    >
      <div id="sample-audit" className="mx-auto mt-12 max-w-5xl scroll-mt-24">
        <p className="mx-auto flex max-w-2xl items-start gap-2.5 rounded-xl bg-frost p-4 text-left text-sm leading-relaxed text-deep">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-glacier"
            aria-hidden="true"
          />
          <span>
            <span className="font-semibold">Demonstration.</span> The
            sample below does not fetch, crawl, or measure the website
            you enter. Results are sample data for a fictional business,
            labeled as such throughout.
          </span>
        </p>
        <div className="mt-6">
          <AuditFlow />
        </div>
      </div>
    </PageHero>
  );
}
