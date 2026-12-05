import type { Metadata } from "next";
import { AuditCta, Eyebrow, PageHero, Section } from "@/components/ui";
import { RESOURCE_ARTICLES, type ResourceCategory } from "@/lib/sample-data";
import { AUDIT_MICROCOPY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "A planned set of plain-language guides on search visibility, local discovery, AI answers, and websites. None of the guides are published yet.",
  openGraph: {
    title: "Resources | Icepath",
    description:
      "The Icepath curriculum for business owners. Guides are planned, not yet published.",
    url: "https://icepath.ai/resources",
    type: "website",
  },
};

const CATEGORIES: ResourceCategory[] = [
  "Search Visibility",
  "Local SEO",
  "AI Discovery",
  "Website Optimization",
  "Business Growth",
];

function categoryId(category: string) {
  return category
    .toLowerCase()
    .replace(/[^a-z]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resource center"
        title="Learn how visibility actually works."
        description="Practical notes on search, local discovery, AI answers, and websites — written for business owners. The titles below are the plan. None of these guides are published yet."
      />

      <Section>
        <div className="mx-auto max-w-3xl">
          {CATEGORIES.map((category) => {
            const articles = RESOURCE_ARTICLES.filter(
              (article) => article.category === category,
            );
            return (
              <section
                key={category}
                id={categoryId(category)}
                className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0"
              >
                <h2 className="text-xs font-semibold tracking-[0.16em] text-deep uppercase">
                  {category}
                </h2>
                <ul className="mt-2 divide-y divide-line">
                  {articles.map((article) => (
                    <li key={article.title} className="py-5">
                      <h3 className="text-lg leading-snug font-semibold text-balance text-navy">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">
                        {article.description}
                      </p>
                      <p className="mt-2 text-xs font-semibold tracking-wide text-muted uppercase">
                        {article.featured ? "Planned first guide" : "Planned guide"}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <div className="mx-auto mt-4 max-w-3xl rounded-2xl border border-line bg-white p-6 text-center shadow-card sm:p-8">
          <Eyebrow>While the guides are being written</Eyebrow>
          <h2 className="type-h2 mt-3 text-navy">
            A free audit shows how this applies to your website.
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-body">
            The list above is the curriculum. The audit is the part you can
            use today.
          </p>
          <div className="mt-6">
            <AuditCta />
          </div>
          <p className="mt-3 text-sm text-muted">{AUDIT_MICROCOPY}</p>
        </div>
      </Section>
    </>
  );
}
