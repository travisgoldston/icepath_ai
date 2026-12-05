import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { AuditCta, PageHero } from "@/components/ui";
import { AUDIT_MICROCOPY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Icepath. A demonstration contact form — messages are not delivered yet.",
  openGraph: {
    title: "Contact | Icepath",
    description: "Get in touch with Icepath.",
    url: "https://icepath.ai/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <PageHero
      eyebrow="Contact"
        title="Contact Icepath"
      description="Questions about Icepath Intelligence, the free audit, or whether the product fits your business? Send a note."
    >
      <div className="mx-auto mt-10 max-w-2xl">
        <ContactForm />
      </div>
      <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-line bg-white p-6 text-center shadow-card sm:p-8">
        <h2 className="type-h3 text-navy">
          Rather start with your website&apos;s numbers?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-body">
          The free audit needs no email and shows your results on screen —
          faster than waiting on a reply.
        </p>
        <div className="mt-5">
          <AuditCta />
        </div>
        <p className="mt-3 text-sm text-muted">{AUDIT_MICROCOPY}</p>
      </div>
    </PageHero>
  );
}
