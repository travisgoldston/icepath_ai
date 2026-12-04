import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/ui";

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
      title="Talk to a human."
      description="Questions about Icepath Intelligence, the free audit, or whether the product fits your business? Send a note."
    >
      <div className="mx-auto mt-10 max-w-2xl">
        <ContactForm />
      </div>
    </PageHero>
  );
}
