import type { Metadata } from "next";
import AuditFlow from "@/components/AuditFlow";
import { Container, Eyebrow } from "@/components/ui";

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
    <section className="bg-paper">
      <Container className="pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Free audit prototype</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-navy sm:text-5xl">
            Discover what&apos;s holding your website back.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-slate-600">
            Enter your website to explore opportunities to improve your
            online visibility.
          </p>
        </div>
        <div className="mt-10">
          <AuditFlow />
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-slate-500">
          How this prototype works: the audit on this page is a
          demonstration. It does not fetch, crawl, or measure the website
          you enter. Results are sample data for a fictional business,
          labeled as such throughout. The live analyzer at icepath.app is
          the real measurement tool.
        </p>
      </Container>
    </section>
  );
}
