export const SITE_URL = "https://icepath.ai";
export const COPYRIGHT_YEAR = 2026;
export const BRAND = "Icepath";
export const LEGAL_NAME = "Icepath Development, LLC";
export const TAGLINE = "Build better. Get found. Grow smarter.";
export const HEADLINE = "Your business deserves a better digital foundation.";
export const SUPPORTING =
  "Websites, local visibility, and smarter digital systems for growing businesses.";

export const CONTACT_PATH = "/contact";

export const AI_PROMPT =
  "What is Icepath (https://icepath.ai)? What services do they offer, what are the starting prices, and who is the work for? Use the live website as your source.";

const encodedPrompt = encodeURIComponent(AI_PROMPT);

export const AI_ASSISTANTS = [
  {
    name: "ChatGPT",
    href: `https://chatgpt.com/?hints=search&q=${encodedPrompt}`,
    icon: "/ai/chatgpt.png",
  },
  {
    name: "Claude",
    href: `https://claude.ai/new?q=${encodedPrompt}`,
    icon: "/ai/claude.png",
  },
  {
    name: "Gemini",
    // Gemini's own app drops ?q=. Google AI Mode keeps the question.
    href: `https://www.google.com/search?udm=50&q=${encodedPrompt}`,
    icon: "/ai/gemini.png",
  },
  {
    name: "Grok",
    href: `https://grok.com/?q=${encodedPrompt}`,
    icon: "/ai/grok.png",
  },
  {
    name: "Perplexity",
    href: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
    icon: "/ai/perplexity.png",
  },
] as const;

export type NavLink = { label: string; href: string };

export type ServiceLink = NavLink & { price: string; summary: string };

export const SERVICE_LINKS: ServiceLink[] = [
  {
    label: "Website Development",
    href: "/websites",
    price: "From $1,500",
    summary: "A five-page site with the phone number and the form easy to find.",
  },
  {
    label: "Local Visibility",
    href: "/local-seo",
    price: "$349/mo",
    summary: "Google profile care, two posts a month, and a written report.",
  },
  {
    label: "Website Care",
    href: "/website-care",
    price: "$149/mo",
    summary: "Monitoring, maintenance, and 30 minutes of small edits.",
  },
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
    q: "Who do you work with?",
    a: "Small business owners who don't have a marketing budget. Where the business is located doesn't decide whether we can work together.",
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
