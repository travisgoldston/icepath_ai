import type { Metadata } from "next";
import { ArrowRight, Compass, Eye, HeartHandshake, Leaf } from "lucide-react";
import {
  Button,
  Card,
  Container,
  Eyebrow,
  SectionHeading,
} from "@/components/ui";
import { TAGLINE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Icepath exists to make powerful technology more useful and accessible to the businesses that need it most.",
  openGraph: {
    title: "About | Icepath",
    description:
      "Icepath exists to make powerful technology more useful and accessible to the businesses that need it most.",
    url: "https://icepath.ai/about",
    type: "website",
  },
};

const VALUES = [
  {
    icon: Eye,
    title: "Long-term thinking",
    text: "We build for the business you will be in five years, not for this quarter's launch announcement.",
  },
  {
    icon: Compass,
    title: "Simplicity",
    text: "If a business owner needs a translator to use the tool, the tool has failed. Plain language is a feature.",
  },
  {
    icon: HeartHandshake,
    title: "Usefulness",
    text: "Software earns its place by helping a real decision. Everything else is decoration.",
  },
  {
    icon: Leaf,
    title: "Responsible technology",
    text: "AI results are reported with their limits attached. We would rather understate a result than overpromise one.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-paper">
        <Container className="pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>About Icepath</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-navy sm:text-5xl">
              A clearer path to what&apos;s next.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-pretty text-slate-600">
              Icepath exists to make powerful technology more useful and
              accessible to the businesses that need it most.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-slate-600">
              We believe better decisions begin with better information. Our
              goal is to build practical tools that help businesses
              understand their opportunities, take meaningful action, and
              grow with confidence.
            </p>
            <p className="mt-6 text-sm font-semibold tracking-[0.18em] text-glacier">
              {TAGLINE}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-16 sm:py-24">
          <SectionHeading
            eyebrow="How we work"
            title="Four commitments that shape everything we build."
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <li key={v.title}>
                <Card className="h-full p-6">
                  <span className="inline-flex rounded-xl bg-frost p-3">
                    <v.icon className="h-6 w-6 text-glacier" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-semibold text-navy">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {v.text}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-y border-line bg-paper">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              align="left"
              eyebrow="Where we are headed"
              title="One brand. Practical software, one product at a time."
            />
            <div className="mt-8 space-y-4">
              <Card className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-navy">
                    Icepath Intelligence — now
                  </h3>
                  <span className="rounded-full bg-frost px-2.5 py-1 text-[11px] font-semibold tracking-wide text-glacier uppercase">
                    First product
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Website health, search performance, competitor position,
                  and AI visibility for small and midsize businesses. Start
                  with the free audit; ongoing monitoring follows.
                </p>
              </Card>
              <Card className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-navy">
                    Business automation — later
                  </h3>
                  <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-500 uppercase ring-1 ring-line">
                    Future direction
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Practical automation built on the same measurement: follow
                  up on what the data shows, not on hunches. Direction only
                  — nothing is promised or dated.
                </p>
              </Card>
              <Card className="p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-navy">
                    Analytics — later
                  </h3>
                  <span className="rounded-full bg-paper px-2.5 py-1 text-[11px] font-semibold tracking-wide text-slate-500 uppercase ring-1 ring-line">
                    Future direction
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Deeper reporting that connects visibility to business
                  outcomes, built only after the measurement foundation is
                  proven with real customers.
                </p>
              </Card>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-500">
              Icepath is the parent brand. Intelligence is the first product.
              We expand when paying customers prove each step — not before.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-16 sm:pb-24">
        <Container>
          <div className="overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
            <h2 className="mx-auto max-w-xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
              See where your business stands.
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-300">
              Start with a free audit. No credit card required.
            </p>
            <div className="mt-8">
              <Button href="/audit" variant="light">
                Run Your Free Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
