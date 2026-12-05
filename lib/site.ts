export const SITE_URL = "https://icepath.ai";
// Static build-time constant: Next.js prerendering forbids `new Date()`
// in server components, so the footer year is set here and bumped
// when the site is rebuilt in a new year.
export const COPYRIGHT_YEAR = 2026;
export const APP_URL = "https://icepath.app";
export const ANALYZER_URL = "https://icepath.app/analyze";
/** Low-friction truth, reused under every audit CTA. Verified: the live
 * analyzer asks for no email, no account, and no payment, and shows
 * results on screen. */
export const AUDIT_MICROCOPY =
  "Free · No email · No account · Results on screen.";
export const TAGLINE = "BUILD WHAT'S NEXT.";
export const SUPPORTING_COPY =
  "See how customers find your business, what is holding the website back, and which improvements are worth doing first.";

export type NavLink = { label: string; href: string; external?: boolean };

export const NAV_LINKS: NavLink[] = [
  { label: "Product", href: "/intelligence" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export const FOOTER_PRODUCT_LINKS: NavLink[] = [
  { label: "Icepath Intelligence", href: "/intelligence" },
  { label: "Pricing", href: "/pricing" },
  { label: "Run Your Free Audit", href: ANALYZER_URL, external: true },
  { label: "Sign In", href: APP_URL, external: true },
];

export const FOOTER_COMPANY_LINKS: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export const FOOTER_RESOURCE_LINKS: NavLink[] = [
  { label: "Resource Center", href: "/resources" },
  { label: "Search Visibility", href: "/resources#search-visibility" },
  { label: "AI Discovery", href: "/resources#ai-discovery" },
  { label: "Website Optimization", href: "/resources#website-optimization" },
];
