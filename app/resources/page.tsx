import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import {
  Button,
  Eyebrow,
  PageHero,
  Section,
} from "@/components/ui";
import { RESOURCE_ARTICLES, type ResourceCategory } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Practical guides on search visibility, local SEO, AI discovery, and website optimization — written in plain English for business owners.",
  openGraph: {
    title: "Resources | Icepath",
    description:
      "Practical guides on search visibility, local SEO, AI discovery, and website optimization.",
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

function ArticleCard({
  article,
}: {
  article: (typeof RESOURCE_ARTICLES)[number];
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 shadow-card">
      <div className="flex items-center gap-3 text-xs">
        <span className="font-semibold tracking-wide text-glacier uppercase">
          {article.category}
        </span>
        <span className="inline-flex items-center gap-1 text-muted">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {article.readTime}
        </span>
      </div>
      <h3 className="mt-4 text-lg leading-snug font-semibold text-balance text-navy">
        {article.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
        {article.description}
      </p>
      <p className="mt-4 text-sm font-medium text-muted">Guide coming soon</p>
    </article>
  );
}

export default function ResourcesPage() {
  const featured = RESOURCE_ARTICLES.find((a) => a.featured);
  const rest = RESOURCE_ARTICLES.filter((a) => !a.featured);
  return (
    <>
      <PageHero
        eyebrow="Resource center"
        title="Learn how visibility actually works."
        description="Practical education on search, local discovery, AI answers, and websites — written in plain English, with no jargon and no sales pitch."
      >
        {featured ? (
          <article className="mx-auto mt-12 max-w-4xl rounded-2xl border border-line bg-white shadow-card">
            <div className="grid gap-6 p-7 sm:p-9 md:grid-cols-[1.2fr_1fr]">
              <div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-semibold tracking-wide text-glacier uppercase">
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-muted">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="type-h2 mt-4 text-balance text-navy">
                  {featured.title}
                </h2>
                <p className="mt-3 leading-relaxed text-body">
                  {featured.description}
                </p>
                <p className="mt-4 text-sm font-medium text-muted">
                  Featured guide — coming soon
                </p>
              </div>
              <div className="flex items-center rounded-2xl bg-navy p-6">
                <div>
                  <BookOpen
                    className="h-8 w-8 text-brand"
                    aria-hidden="true"
                  />
                  <p className="mt-3 font-semibold text-white">
                    Start here if you are new.
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ondark">
                    One guide that ties search, maps, reviews, and AI
                    answers into a single picture of how customers find
                    you.
                  </p>
                </div>
              </div>
            </div>
          </article>
        ) : null}
      </PageHero>

      <Section>
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold tracking-wide text-muted uppercase">
            Browse by topic
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-body">
            {CATEGORIES.map((c, i) => (
              <span key={c}>
                {i > 0 ? (
                  <span className="mx-2 text-muted" aria-hidden="true">
                    ·
                  </span>
                ) : null}
                {c}
              </span>
            ))}
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <li key={article.title}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-line bg-white p-6 text-center shadow-card sm:p-8">
          <Eyebrow>New here?</Eyebrow>
          <h2 className="type-h2 mt-3 text-navy">
            Reading is useful. Measuring is better.
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-body">
            The guides explain the ideas. A free audit shows how they apply
            to your own website.
          </p>
          <div className="mt-6">
            <Button href="/audit">
              Run Your Free Audit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
