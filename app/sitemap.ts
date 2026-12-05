import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PATHS = ["", "/websites", "/local-seo", "/website-care", "/about", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: path === "" ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified: "2026-12-05",
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
