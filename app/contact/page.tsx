import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import { Container, Eyebrow } from "@/components/ui";
import { publicContactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Request a free website review from Icepath. Tell us about the business and the service you need. The form sends a message only when email delivery is connected.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Icepath",
    description: "Request a free website review. Tell us what the business needs online.",
    url: "https://icepath.ai/contact",
    type: "website",
  },
};

export default function ContactPage() {
  const email = publicContactEmail();
  return (
    <section className="bg-snow">
      <Container className="py-16 sm:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <Eyebrow tone="quiet">Contact</Eyebrow>
            <h1 className="type-h1 mt-4 text-balance text-ink">Get a free website review.</h1>
            <p className="type-lead mt-4 text-quiet">
              Tell us about the business, the site you have, and what you want to be easier.
              If the work is a fit, the next step is a conversation about scope and price.
            </p>
            <ul className="mt-8 space-y-3 text-sm leading-relaxed text-quiet">
              <li>Website projects start at $1,500.</li>
              <li>Local visibility is $349 a month.</li>
              <li>Website care is $149 a month.</li>
            </ul>
            {email ? (
              <p className="mt-8 text-sm text-quiet">
                Or email{" "}
                <a href={`mailto:${email}`} className="font-semibold text-ink underline underline-offset-2">
                  {email}
                </a>
                .
              </p>
            ) : null}
          </div>
          <Suspense fallback={<div className="h-96 rounded-2xl border border-hairline bg-white" />}>
            <ContactForm />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}
