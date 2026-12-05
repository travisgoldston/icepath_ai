import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const ALLOWED = [
  "*",
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "GrokBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: ALLOWED.map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
