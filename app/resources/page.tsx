import type { Metadata } from "next";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import {
  Button,
  Card,
  Container,
  Eyebrow,
  SectionHeading,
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
    <article className="flex h-full flex-col">
      <Card className="flex h-full flex-col p-6">
        <div className="flex items-center gap-3 text-xs">
          <span className="rounded-full bg-frost px-2.5 py-1 font-semibold text-glacier">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>
        <h3 className="mt-4 text-lg leading-snug font-semibold text-balance text-navy">
          {article.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {article.description}
        </p>
        <p className="mt-4 text-sm font-semibold text-glacier">
          Guide coming soon
        </p>
      </Card>
    </article>
  );
}

export default function ResourcesPage() {
  const featured = RESOURCE_ARTICLES.find((a) => a.featured);
  const rest = RESOURCE_ARTICLES.filter((a) => !a.featured);
  return (
    <>
      <section className="bg-paper">
        <Container className="pt-14 pb-16 sm:pt-20 sm:pb-20">
          <SectionHeading
            eyebrow="Resource center"
            title="Learn how visibility actually works."
            description="Practical education on search, local discovery, AI answers, and websites — written in plain English, with no jargon and no sales pitch."
          />

          {featured ? (
            <article className="mx-auto mt-12 max-w-4xl">
              <Card className="grid gap-6 p-7 sm:p-9 md:grid-cols-[1.2fr_1fr]">
                <div>
                  <div className="flex items-center gap-3 text-xs">
                    <span className="rounded-full bg-frost px-2.5 py-1 font-semibold text-glacier">
                      {featured.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {featured.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl leading-snug font-semibold text-balance text-navy sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-slate-600">
                    {featured.description}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-glacier">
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
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      One guide that ties search, maps, reviews, and AI
                      answers into a single picture of how customers find
                      you.
                    </p>
                  </div>
                </div>
              </Card>
            </article>
          ) : null}

          <div className="mx-auto mt-12 max-w-5xl">
            <h2 className="text-sm font-semibold tracking-wide text-slate-500 uppercase">
              Browse by topic
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <ul className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <li key={article.title}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-line bg-white p-6 text-center sm:p-8">
            <Eyebrow>New here?</Eyebrow>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-navy">
              Reading is useful. Measuring is better.
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-600">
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
        </Container>
      </section>
    </>
  );
}
