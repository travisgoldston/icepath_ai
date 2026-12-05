import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import { Container, Eyebrow } from "@/components/ui";
import { publicContactEmail } from "@/lib/site";

const CHOICES = [
  {
    href: "/contact?service=websites",
    title: "The site is missing, or you would not send a customer to it",
    detail: "Website development, from $1,500",
  },
  {
    href: "/contact?service=local-seo",
    title: "You have a site, and customers still have trouble finding you",
    detail: "Local visibility, $349 a month",
  },
  {
    href: "/contact?service=website-care",
    title: "The site is fine, and you want it looked after",
    detail: "Website care, $149 a month",
  },
];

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
            <ul className="mt-8 space-y-3">
              {CHOICES.map((choice) => (
                <li key={choice.href}>
                  <Link
                    href={choice.href}
                    className="block rounded-xl border border-hairline bg-white px-4 py-3 hover:border-ink"
                  >
                    <span className="block text-sm font-semibold text-ink">{choice.detail}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-quiet">{choice.title}</span>
                  </Link>
                </li>
              ))}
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
