import Link from "next/link";
import { Check } from "lucide-react";
import JsonLd from "./JsonLd";
import { Button, Container, Eyebrow, FaqList, Section } from "./ui";
import { PRICE_CAVEAT } from "@/lib/site";
import { serviceJsonLd, type ServiceContent } from "@/lib/services";

export default function ServiceView({ service }: { service: ServiceContent }) {
  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <section className="bg-night text-snow">
        <Container className="py-20 sm:py-24">
          <div className="max-w-3xl">
            <Eyebrow>{service.eyebrow}</Eyebrow>
            <h1 className="type-h1 mt-4 text-balance text-snow">{service.title}</h1>
            <p className="type-lead mt-5 max-w-2xl text-slate">{service.lede}</p>
            <p className="mt-6 text-3xl font-semibold tracking-tight text-snow">
              {service.price}{" "}
              <span className="text-base font-medium text-slate">{service.priceSuffix}</span>
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate">{service.priceDetail}</p>
            <div className="mt-8">
              <Button href={`/contact?service=${service.slug}`}>Get a Free Website Review</Button>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <div className="max-w-3xl">
          <h2 className="type-h2 text-ink">{service.concrete.title}</h2>
          <p className="mt-4 leading-relaxed text-quiet">{service.concrete.intro}</p>
        </div>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2">
          {service.concrete.items.map((item, index) => (
            <li
              key={item.title}
              className={`rounded-2xl border p-5 ${
                item.separate ? "border-ink bg-night text-snow" : "border-hairline bg-white"
              }`}
            >
              <p className={`text-sm font-semibold tabular-nums ${item.separate ? "text-ice" : "text-glacier"}`}>
                {item.separate ? "Outside the plan" : String(index + 1).padStart(2, "0")}
              </p>
              <h3 className={`mt-3 font-semibold ${item.separate ? "text-snow" : "text-ink"}`}>{item.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${item.separate ? "text-slate" : "text-quiet"}`}>
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="max-w-3xl">
          <h2 className="type-h2 text-ink">What this is</h2>
          {service.explanation.map((paragraph) => (
            <p key={paragraph} className="mt-4 leading-relaxed text-quiet">
              {paragraph}
            </p>
          ))}
        </div>
      </Section>

      <Section tone="white">
        <h2 className="type-h2 text-ink">What you get</h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {service.deliverables.map((item) => (
            <li key={item.title} className="rounded-2xl border border-hairline bg-snow p-6">
              <Check className="h-5 w-5 text-glacier" aria-hidden="true" />
              <h3 className="mt-4 font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-quiet">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="type-h2 text-ink">Who it is for</h2>
            <ul className="mt-6 space-y-4">
              {service.audience.map((item) => (
                <li key={item} className="border-t border-hairline pt-4 text-sm leading-relaxed text-quiet">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="type-h2 text-ink">Why it matters</h2>
            <ul className="mt-6 space-y-6">
              {service.benefits.map((item) => (
                <li key={item.title}>
                  <h3 className="font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-quiet">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <h2 className="type-h2 text-ink">How it works</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, index) => (
            <li key={step.title} className="border-t border-ink pt-5">
              <p className="text-sm font-semibold text-quiet tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-quiet">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="max-w-3xl">
          <h2 className="type-h2 text-ink">Price</h2>
          <p className="mt-4 text-4xl font-semibold tracking-tight text-ink">
            {service.price}{" "}
            <span className="text-base font-medium text-quiet">{service.priceSuffix}</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-quiet">{PRICE_CAVEAT}</p>
          <p className="mt-6">
            <Button href={`/contact?service=${service.slug}`}>Get a Free Website Review</Button>
          </p>
        </div>
      </Section>

      <Section tone="white">
        <h2 className="type-h2 text-ink">Questions</h2>
        <div className="mt-8">
          <FaqList items={service.faqs} />
        </div>
        <p className="mt-10 text-sm text-quiet">
          Looking for a different kind of help?{" "}
          <Link href="/contact" className="font-semibold text-ink underline underline-offset-2">
            Tell us what you need
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
