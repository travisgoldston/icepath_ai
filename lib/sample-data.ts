/**
 * Demonstration data for the marketing site's product mockups and the
 * interactive audit prototype. Every number here is invented, belongs to
 * a plainly fictional business, and must always render beside a
 * "Sample data" badge. Nothing in this file is a measurement of any
 * real website, ranking, or AI system.
 */

export const FICTIONAL_BUSINESS = {
  name: "Acme Plumbing & Heating",
  location: "Springfield",
  url: "acmeplumbing.example.com",
  industry: "Plumbing contractor",
} as const;

export const HEALTH = {
  overall: 62,
  search: 58,
  website: 64,
  ai: 41,
} as const;

/** 12 weeks of illustrative overall scores, oldest first. */
export const HISTORY_WEEKS: { week: string; score: number }[] = [
  { week: "W1", score: 48 },
  { week: "W2", score: 50 },
  { week: "W3", score: 49 },
  { week: "W4", score: 53 },
  { week: "W5", score: 52 },
  { week: "W6", score: 55 },
  { week: "W7", score: 54 },
  { week: "W8", score: 57 },
  { week: "W9", score: 56 },
  { week: "W10", score: 59 },
  { week: "W11", score: 61 },
  { week: "W12", score: 62 },
];

/** Illustrative search-performance trend, oldest first. */
export const SEARCH_TREND: number[] = [42, 44, 43, 47, 46, 50, 49, 52, 54, 53, 56, 58];

export const TECHNICAL_ISSUES: {
  title: string;
  detail: string;
  severity: "High" | "Medium" | "Low";
  pages: string;
}[] = [
  {
    title: "Missing meta descriptions",
    detail: "Pages without a unique description show a generic snippet in search results.",
    severity: "High",
    pages: "14 pages",
  },
  {
    title: "Slow largest contentful paint",
    detail: "The main service page takes 3.8 seconds to show its main content on mobile.",
    severity: "High",
    pages: "3 pages",
  },
  {
    title: "Images without alt text",
    detail: "Photos on service pages have no text alternative for screen readers and search engines.",
    severity: "Medium",
    pages: "22 images",
  },
  {
    title: "No local business schema",
    detail: "Search engines cannot confidently read the business name, address, and hours.",
    severity: "Medium",
    pages: "Whole site",
  },
  {
    title: "Thin service pages",
    detail: "Three service pages have under 150 words of useful content.",
    severity: "Low",
    pages: "3 pages",
  },
];

export const COMPETITORS: { name: string; score: number; you: boolean }[] = [
  { name: "Acme Plumbing & Heating", score: 62, you: true },
  { name: "Riverside Plumbing Co.", score: 74, you: false },
  { name: "Summit Air & Heat", score: 68, you: false },
  { name: "Bluebonnet Mechanical", score: 55, you: false },
];

export const AI_VISIBILITY = {
  promptsTested: 12,
  mentioned: 5,
  recommended: 2,
  shareOfVoice: 18,
  note: "Measured across 12 sample prompts on three AI systems during one test week. AI answers change from day to day, and a small sample cannot represent every system or every question a customer might ask.",
  prompts: [
    { prompt: "Best plumber near Springfield for a water heater replacement", result: "Mentioned, not recommended" },
    { prompt: "Who fixes burst pipes in Springfield?", result: "Not mentioned" },
    { prompt: "Affordable plumbers in Springfield with good reviews", result: "Recommended" },
    { prompt: "Plumber that offers same-day service in Springfield", result: "Mentioned, not recommended" },
  ],
} as const;

export const RECOMMENDATIONS: {
  title: string;
  detail: string;
  impact: "High" | "Medium";
  effort: "Low" | "Medium";
}[] = [
  {
    title: "Add local business schema to every page",
    detail: "Help search engines and AI systems read your name, service area, and hours correctly.",
    impact: "High",
    effort: "Low",
  },
  {
    title: "Write unique meta descriptions for 14 pages",
    detail: "Give each service page its own plain-English summary for search results.",
    impact: "High",
    effort: "Low",
  },
  {
    title: "Speed up the water heater service page",
    detail: "Compress the hero image and defer the chat widget to bring load time under 2.5 seconds.",
    impact: "High",
    effort: "Medium",
  },
  {
    title: "Add an answer-first section to each service page",
    detail: "One short paragraph that directly answers the question customers ask, in plain language.",
    impact: "Medium",
    effort: "Medium",
  },
  {
    title: "Ask recent customers for reviews",
    detail: "A steady flow of new reviews supports both local rankings and AI recommendations.",
    impact: "Medium",
    effort: "Low",
  },
];

export type ResourceCategory =
  | "Search Visibility"
  | "Local SEO"
  | "AI Discovery"
  | "Website Optimization"
  | "Business Growth";

export const RESOURCE_ARTICLES: {
  title: string;
  description: string;
  category: ResourceCategory;
  readTime: string;
  featured?: boolean;
}[] = [
  {
    title: "How customers actually find a local business online",
    description:
      "Search results, maps, reviews, and AI answers all play a part. Learn how the pieces fit together before you spend money on any one of them.",
    category: "Search Visibility",
    readTime: "6 min read",
    featured: true,
  },
  {
    title: "What a Google Business Profile does, in plain English",
    description:
      "Your profile is often the first thing a customer sees. Here is what each field does and which ones are worth your time.",
    category: "Local SEO",
    readTime: "5 min read",
  },
  {
    title: "AI search, explained for business owners",
    description:
      "ChatGPT, Gemini, and other AI systems answer questions differently than Google. Learn what they read, what they cite, and what you can and cannot control.",
    category: "AI Discovery",
    readTime: "7 min read",
  },
  {
    title: "Why your website speed is a business problem, not a tech problem",
    description:
      "A slow page loses customers before they read a word. Learn how speed is measured and which fixes matter most.",
    category: "Website Optimization",
    readTime: "4 min read",
  },
  {
    title: "Reading your own search data without drowning in it",
    description:
      "Three numbers tell you most of what you need to know about search performance. Everything else can wait.",
    category: "Search Visibility",
    readTime: "5 min read",
  },
  {
    title: "Reviews: how to ask, how to respond, and what to ignore",
    description:
      "A simple, honest process for building review volume over time, and how to handle the occasional unfair one.",
    category: "Local SEO",
    readTime: "6 min read",
  },
  {
    title: "What AI visibility testing can and cannot tell you",
    description:
      "Small prompt samples show a moment in time. Learn how to read the results honestly and avoid overreacting to a single answer.",
    category: "AI Discovery",
    readTime: "5 min read",
  },
  {
    title: "The five website fixes that help almost every small business",
    description:
      "Titles, descriptions, headings, speed, and contact details. Unremarkable work that compounds.",
    category: "Website Optimization",
    readTime: "4 min read",
  },
  {
    title: "How to choose what to fix first",
    description:
      "Every improvement competes for the same afternoon. A simple impact-versus-effort way to order the list.",
    category: "Business Growth",
    readTime: "4 min read",
  },
];
