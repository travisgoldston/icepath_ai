import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Container, Eyebrow } from "@/components/ui";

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
    <section className="bg-paper">
      <Container className="pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-2xl">
          <div className="text-center">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-navy sm:text-5xl">
              Talk to a human.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Questions about Icepath Intelligence, the free audit, or
              whether the product fits your business? Send a note.
            </p>
          </div>
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
