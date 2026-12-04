import type { Metadata } from "next";
import AuditFlow from "@/components/AuditFlow";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free Website Audit",
  description:
    "Discover what is holding your website back. An interactive demonstration of the Icepath audit experience using clearly labeled sample data.",
  openGraph: {
    title: "Free Website Audit | Icepath",
    description:
      "Discover what is holding your website back — a demonstration using sample data.",
    url: "https://icepath.ai/audit",
    type: "website",
  },
};

export default function AuditPage() {
  return (
    <PageHero
      eyebrow="Free audit prototype"
      title="Discover what's holding your website back."
      description="Enter your website to explore opportunities to improve your online visibility."
    >
      <div className="mt-10">
        <AuditFlow />
      </div>
      <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-body">
        How this prototype works: the audit on this page is a
        demonstration. It does not fetch, crawl, or measure the website
        you enter. Results are sample data for a fictional business,
        labeled as such throughout. The live analyzer at icepath.app is
        the real measurement tool.
      </p>
    </PageHero>
  );
}
