import type { Metadata } from "next";
import { Button, Container, Eyebrow, Section } from "@/components/ui";
import { LEGAL_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Icepath is a small digital development company. Direct work, practical systems, and no agency overhead. Icepath Development, LLC is the company behind the brand.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Icepath",
    description:
      "A small, independently operated digital partner for service businesses. The brand is Icepath. The company is Icepath Development, LLC.",
    url: "https://icepath.ai/about",
    type: "website",
  },
};

const POINTS = [
  {
    title: "Direct collaboration",
    text: "You talk to the person doing the work. There is no account layer between the question and the answer.",
  },
  {
    title: "Practical systems",
    text: "The job is a site people trust, a listing that matches the business, and a way to capture the next inquiry. Not a stack of tools you will not use.",
  },
  {
    title: "Lean on purpose",
    text: "Fixed projects and small monthly plans. Capacity stays limited so the work stays specific.",
  },
  {
    title: "A relationship that can last",
    text: "A website can be a one-time project. Care and local visibility are there when you want the same person to keep looking after it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-night text-snow">
        <Container className="py-20 sm:py-24">
          <div className="max-w-3xl">
            <Eyebrow>About</Eyebrow>
            <h1 className="type-h1 mt-4 text-balance">A clearer digital foundation, without the agency.</h1>
            <p className="type-lead mt-5 text-slate">
              Icepath is a small, independently operated digital development company. The work is
              websites, local visibility, and the systems that keep a service business easy to
              find and easy to contact.
            </p>
          </div>
        </Container>
      </section>

      <Section>
        <div className="max-w-3xl">
          <p className="leading-relaxed text-quiet">
            Service businesses do not need a large marketing department to have a site that holds
            up and a Google listing that is accurate. They need someone technical who will say
            what is included, do that work, and leave the accounts in the owner&apos;s name.
          </p>
          <p className="mt-4 leading-relaxed text-quiet">
            That is the practice. The first focus is established local companies in Utah,
            especially around Salt Lake City: trades, home services, and specialty contractors.
            The same scope is available anywhere in the United States.
          </p>
          <p className="mt-4 leading-relaxed text-quiet">
            Icepath is the name on the work. {LEGAL_NAME} is the company that contracts it. The
            site does not publish a headcount, a founding year, or a list of awards, because
            those are not what the next project depends on.
          </p>
        </div>
        <ul className="mt-14 grid gap-8 sm:grid-cols-2">
          {POINTS.map((point) => (
            <li key={point.title} className="border-t border-hairline pt-5">
              <h2 className="text-lg font-semibold text-ink">{point.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-quiet">{point.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="bg-snow">
        <Container className="pb-20 sm:pb-28">
          <div className="rounded-3xl bg-night px-6 py-14 sm:px-12">
            <h2 className="type-h2 max-w-xl text-balance text-snow">
              Tell us what the business needs online.
            </h2>
            <p className="mt-4 max-w-xl text-slate">
              A short note is enough. We will say whether a project, a monthly plan, or neither
              is the right next step.
            </p>
            <div className="mt-8">
              <Button href="/contact">Get a Free Website Review</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
