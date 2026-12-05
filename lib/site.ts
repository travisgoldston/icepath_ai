export const SITE_URL = "https://icepath.ai";
export const COPYRIGHT_YEAR = 2026;
export const BRAND = "Icepath";
export const LEGAL_NAME = "Icepath Development, LLC";
export const TAGLINE = "Build better. Get found. Grow smarter.";
export const HEADLINE = "Your business deserves a better digital foundation.";
export const SUPPORTING =
  "Websites, local visibility, and smarter digital systems for growing businesses.";

export const CONTACT_PATH = "/contact";

export type NavLink = { label: string; href: string };

export const SERVICE_LINKS: NavLink[] = [
  { label: "Website Development", href: "/websites" },
  { label: "Local Visibility", href: "/local-seo" },
  { label: "Website Care", href: "/website-care" },
];

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Public inbox, shown only when the owner has set CONTACT_EMAIL. */
export function publicContactEmail() {
  const value = process.env.CONTACT_EMAIL?.trim() ?? "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null;
}

export const INQUIRY_SERVICES = [
  "Website development",
  "Local visibility",
  "Website care",
  "Not sure yet",
] as const;

export type InquiryService = (typeof INQUIRY_SERVICES)[number];

export type InquiryInput = {
  name: string;
  business: string;
  email: string;
  phone: string;
  website: string;
  message: string;
  service: string;
};

export function validateInquiry(input: InquiryInput) {
  const errors: Partial<Record<keyof InquiryInput, string>> = {};
  if (!input.name.trim()) errors.name = "Enter your name.";
  if (!input.business.trim()) errors.business = "Enter your business name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (input.phone.trim() && !/^[\d\s().+\-]{7,}$/.test(input.phone.trim())) {
    errors.phone = "Enter a phone number we can call, or leave this blank.";
  }
  if (input.website.trim()) {
    const raw = input.website.trim();
    const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      const url = new URL(withScheme);
      if (!url.hostname.includes(".")) {
        errors.website = "Enter a website address, or leave this blank.";
      }
    } catch {
      errors.website = "Enter a website address, or leave this blank.";
    }
  }
  if (!INQUIRY_SERVICES.includes(input.service as InquiryService)) {
    errors.service = "Choose a service.";
  }
  if (input.message.trim().length < 12) {
    errors.message = "Tell us a little about what you need.";
  }
  return errors;
}

export const PRICE_CAVEAT =
  "Prices are starting points. The final scope is confirmed in writing before any work begins. Hosting bills, domain registration, third-party software, and unlimited revisions are not included unless the proposal says so.";

export const HOME_FAQS = [
  {
    q: "How much does a website cost?",
    a: "A focused website starts at $1,500. That covers a custom, mobile-first site of up to five core pages, a contact form, on-page SEO foundations, analytics set up in your own account, and deployment. A larger site is quoted before work starts. The number on this site is a starting point, not a final invoice.",
  },
  {
    q: "How long does development take?",
    a: "The schedule is part of the proposal. A five-page site is a defined project, and the date is set once the scope and the content are clear. Work does not start until both sides have agreed what is included.",
  },
  {
    q: "Do you work with existing websites?",
    a: "Yes. Local visibility and website care are built for sites that already exist. A new website is the right path when the current one cannot be made fast, clear, or easy to trust. We will say which is which before you hire us.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. Website care is $149 a month for monitoring, routine maintenance, and 30 minutes of small content changes. Local visibility is $349 a month. Neither plan is an unlimited retainer.",
  },
  {
    q: "Do you work with businesses outside Utah?",
    a: "Yes. The first focus is established service businesses in Utah, including the Salt Lake City area. The same work is available to businesses anywhere in the United States.",
  },
  {
    q: "Can services be customized?",
    a: "Yes. Each package describes a starting scope. Before work begins we write down what is included, what is not, and what it costs. You can hire one service or combine a website project with a monthly plan.",
  },
  {
    q: "Do I own my website?",
    a: "After the project is paid as agreed, you own the website we built for you, including the pages and the design. Your domain, hosting account, and third-party tools should be in your name. The project agreement is the document that records the handoff.",
  },
  {
    q: "What happens after a website launches?",
    a: "You receive the site, access to the accounts, and a short walkthrough of how to request changes. Monitoring and later edits are a separate website care plan. They are not included in the build price unless the proposal says so.",
  },
];
