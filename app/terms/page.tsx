import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { LEGAL_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms for using the Icepath website. Services are agreed in a separate proposal. Prices on the site are starting points, and rankings are not guaranteed.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | Icepath",
    description:
      "Terms for icepath.ai, operated by Icepath Development, LLC. Project work is covered by a separate agreement.",
    url: "https://icepath.ai/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <section className="bg-snow">
      <Container size="narrow" className="py-16 sm:py-24">
        <h1 className="type-h1 text-ink">Terms of Service</h1>
        <p className="mt-3 text-sm text-quiet">
          {LEGAL_NAME}. Last updated December 5, 2026.
        </p>
        <div className="mt-10 space-y-8 text-sm leading-relaxed text-quiet">
          <section>
            <h2 className="text-lg font-semibold text-ink">The site and the work</h2>
            <p className="mt-2">
              Icepath is the brand. {LEGAL_NAME} operates this website. The pages describe
              services. Hiring Icepath happens in a separate proposal or agreement, which
              controls the price, the scope, and the schedule. If that agreement and these terms
              disagree about a project, the agreement wins.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Prices on this site</h2>
            <p className="mt-2">
              Dollar amounts are starting points. They are not a quote. Hosting bills, domain
              registration, third-party software, and unlimited revisions are outside those
              starting prices unless a proposal includes them. Nothing is owed, and no work
              begins, until both sides accept a written scope.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">What we do not promise</h2>
            <p className="mt-2">
              Icepath does not guarantee search rankings, map positions, traffic, leads, or
              revenue. Local visibility is a defined set of tasks and a monthly report. Results
              depend on the market, the competitors, and the platforms involved.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Ownership</h2>
            <p className="mt-2">
              After a website project is paid as the agreement describes, you own the pages and
              the design delivered for that project. Your domain, hosting account, and
              third-party subscriptions should be in your name. Tools Icepath uses to run its
              own business stay with Icepath.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Using the site</h2>
            <p className="mt-2">
              Do not misuse the contact form, attempt to disrupt the site, or submit information
              you do not have the right to send. The pages are for learning about the services.
              They are not professional legal, financial, or engineering advice for a job site.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">The website itself</h2>
            <p className="mt-2">
              icepath.ai is provided as a marketing site. Pages can change, and a feature such as
              the inquiry form works only when delivery is connected. {LEGAL_NAME} is not liable
              for decisions you make solely from reading these pages.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Law</h2>
            <p className="mt-2">
              These terms follow the laws that apply to {LEGAL_NAME}, without a conflict-of-law
              detour. A project agreement can name its own venue.
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
