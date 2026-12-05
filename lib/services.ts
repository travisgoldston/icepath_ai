import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export type ServiceContent = {
  slug: "websites" | "local-seo" | "website-care";
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lede: string;
  price: string;
  priceSuffix: string;
  priceDetail: string;
  cardFor: string;
  cardIncludes: string[];
  cardExcludes: string;
  concrete: {
    title: string;
    intro: string;
    items: { title: string; text: string; separate?: boolean }[];
  };
  explanation: string[];
  deliverables: { title: string; text: string }[];
  audience: string[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  schemaName: string;
  schemaPrice: string;
};

export const SERVICES: ServiceContent[] = [
  {
    slug: "websites",
    navLabel: "Website Development",
    metaTitle: "Website Development for Small Businesses",
    metaDescription:
      "Custom websites for service businesses, starting at $1,500. Mobile-first pages, lead capture, on-page SEO foundations, and deployment. Scope is confirmed before work begins.",
    eyebrow: "Website development",
    title: "A website that makes the next step obvious.",
    lede: "Modern, fast, responsive websites designed around your business and the customers who need to trust you enough to call.",
    price: "$1,500",
    priceSuffix: "starting price",
    priceDetail:
      "A five-page site for a service business. Extra pages, photography, and custom tools are quoted separately.",
    cardFor: "The site is missing, or you would not send a customer to the one you have.",
    cardIncludes: [
      "A custom site of up to five pages",
      "Phone number and contact form, built for a phone",
      "On-page SEO foundations and deployment",
    ],
    cardExcludes: "Hosting, the domain, and unlimited revisions are outside this price.",
    concrete: {
      title: "A typical build is five pages",
      intro: "This is the starting scope. Extra pages are written into the proposal before they are added.",
      items: [
        { title: "Home", text: "What you do, where you work, and how to call." },
        { title: "Services", text: "The jobs you want, in the words a customer uses." },
        { title: "Service area", text: "The cities and neighborhoods you actually cover." },
        { title: "About", text: "Who shows up, without a manufactured company history." },
        { title: "Contact", text: "A phone number and a form that asks for the right details." },
      ],
    },
    explanation: [
      "Most local service sites fail in ordinary ways. The phone number is hard to find, the services are vague, and the page is slow on a phone in a truck. Icepath builds a site that explains the work, shows the service area, and gives a visitor one clear way to ask for help.",
      "The starting project is deliberately small: up to five core pages, designed and written around how your customers actually choose a contractor. It is not a template with your logo dropped in, and it is not an open-ended agency engagement.",
    ],
    deliverables: [
      {
        title: "Custom website design",
        text: "A layout made for your services, your service area, and the questions customers ask before they call. Not a recycled theme.",
      },
      {
        title: "Mobile-first development",
        text: "Pages that stay readable on a phone, with tap-to-call and a form that does not fight the keyboard.",
      },
      {
        title: "Up to five core pages",
        text: "Typically home, services, about, service area, and contact. More pages are scoped before they are added.",
      },
      {
        title: "Contact forms and lead capture",
        text: "A form that asks for the details you actually need, plus a visible phone number. Submissions go to an inbox you control.",
      },
      {
        title: "On-page SEO foundations",
        text: "Titles, descriptions, headings, and page structure written so search engines and customers can tell what you do and where.",
      },
      {
        title: "Analytics in your account",
        text: "A privacy-conscious analytics setup in an account you own, so the numbers are yours after launch.",
      },
      {
        title: "Deployment",
        text: "The finished site is deployed, usually on Vercel. Ongoing hosting fees are not part of the starting price unless the proposal includes them.",
      },
    ],
    audience: [
      "HVAC, plumbing, electrical, roofing, landscaping, garage door, cleaning, and other trade businesses that are tired of a site they are embarrassed to send.",
      "Owners who want a defined project with a written scope, not a retainer that never ends.",
      "Companies in the Salt Lake City area and across the United States.",
    ],
    benefits: [
      {
        title: "A first impression that holds up",
        text: "Customers decide quickly. A clear site gives them a reason to call you instead of the next result.",
      },
      {
        title: "Fewer missed inquiries",
        text: "The phone, the form, and the service area are where a person on a phone expects them.",
      },
      {
        title: "A foundation you can keep",
        text: "After payment, the site is yours. Later edits are optional website care, not a lock-in.",
      },
    ],
    process: [
      {
        title: "Discover",
        text: "We learn what you sell, where you work, and how customers contact you today.",
      },
      {
        title: "Scope",
        text: "You get a written list of pages, what is included, what is not, the price, and the schedule.",
      },
      {
        title: "Build",
        text: "We design and develop the site, then review it with you before it goes live.",
      },
      {
        title: "Hand off",
        text: "We deploy it, connect the form and analytics in your accounts, and walk you through what you own.",
      },
    ],
    faqs: [
      {
        q: "What does the $1,500 starting price include?",
        a: "Design and development of up to five core pages, a mobile-first layout, a contact form, on-page SEO foundations, analytics in your account, and deployment. Content is based on what you know about the business, shaped into clear pages. A full copywriting engagement, photo shoots, and extra pages are quoted on their own.",
      },
      {
        q: "What is not included?",
        a: "Domain registration, monthly hosting bills, email marketing software, paid ads, logo design, and unlimited revision rounds. If you need any of those, they are listed in the proposal with a price, or left out.",
      },
      {
        q: "Can you rebuild a site I already have?",
        a: "Yes, when the current site is getting in the way. If the problem is visibility or upkeep rather than the site itself, we will say so and point you to local visibility or website care instead.",
      },
      {
        q: "Who writes the words?",
        a: "You know the work. We turn that into page structure, headings, and plain sentences a customer can follow. If you want a separate copywriter, that is outside the starting price.",
      },
    ],
    schemaName: "Website development",
    schemaPrice: "1500",
  },
  {
    slug: "local-seo",
    navLabel: "Local Visibility",
    metaTitle: "Local SEO and Google Business Profile",
    metaDescription:
      "Monthly local visibility for service businesses, $349 a month. Google Business Profile upkeep, two posts, on-page improvements, and a monthly report. No ranking guarantees.",
    eyebrow: "Local visibility",
    title: "Make the business easier to find.",
    lede: "Google Business Profile care and on-page improvements for service companies that depend on nearby customers.",
    price: "$349",
    priceSuffix: "per month",
    priceDetail:
      "A defined monthly scope. It does not include ads, and it does not promise a position on the map.",
    cardFor: "You already have a site and a Google listing, and both need someone on them every month.",
    cardIncludes: [
      "Google Business Profile upkeep",
      "Two posts each month",
      "A short report of what was done",
    ],
    cardExcludes: "Ads are not included, and a map position is not guaranteed.",
    concrete: {
      title: "The monthly checklist",
      intro: "The fee covers these tasks. It does not cover a promise about where you rank.",
      items: [
        { title: "Profile", text: "Categories, services, hours, and photos checked against the real business." },
        { title: "Two posts", text: "Written around services you actually offer." },
        { title: "Pages", text: "Titles and service copy brought in line with the listing." },
        { title: "Reviews", text: "A simple way to ask recent customers, and how to reply." },
        { title: "Report", text: "What changed, what was posted, and what is still open." },
      ],
    },
    explanation: [
      "For a plumber, a roofer, or an HVAC company, the Google listing is often the first thing a customer sees. Hours, categories, services, and photos go stale, and the website does not match the listing. Local visibility is the monthly work of keeping those pieces accurate and useful.",
      "Icepath does not sell rankings. Search results move, competitors change, and no honest vendor can promise the map pack. What you get is consistent work on the profile and the pages, plus a report that says what was done.",
    ],
    deliverables: [
      {
        title: "Google Business Profile maintenance",
        text: "Categories, services, hours, service area, and photos reviewed and corrected when they drift. You keep ownership of the profile.",
      },
      {
        title: "Two posts each month",
        text: "Two Google Business Profile posts written around real services and seasonal work, not filler.",
      },
      {
        title: "On-page improvements",
        text: "Titles, headings, and service pages adjusted so they agree with the listing and the jobs you want.",
      },
      {
        title: "Local search foundations",
        text: "Name, address, and phone consistency, plus the on-site details that help a customer confirm they have the right company.",
      },
      {
        title: "Review workflow guidance",
        text: "A simple way to ask recent customers for reviews, and guidance on how to respond. We do not buy reviews or write fake ones.",
      },
      {
        title: "A monthly report",
        text: "What changed, what was posted, and which profile or page issues are still open. Plain language, not a dump of charts.",
      },
    ],
    audience: [
      "Service businesses that already have a website and a Google listing, and want both looked after every month.",
      "Owners who have been pitched guaranteed first-place rankings and want the work described instead.",
      "Companies based in Utah, including Salt Lake City, and service businesses elsewhere in the United States.",
    ],
    benefits: [
      {
        title: "A listing that matches the business",
        text: "Wrong hours and missing services cost calls. The monthly pass is there to catch that.",
      },
      {
        title: "Pages and profile in agreement",
        text: "Customers and search engines both do better when the site and the listing describe the same company.",
      },
      {
        title: "A record of the work",
        text: "The report shows what happened that month, so the fee is tied to tasks, not a vague promise.",
      },
    ],
    process: [
      {
        title: "Read the current presence",
        text: "We review the listing, the site, and the way the business is described. You tell us which jobs you want more of.",
      },
      {
        title: "Fix the foundations",
        text: "Categories, services, hours, and the pages that disagree with them are corrected first.",
      },
      {
        title: "Keep a monthly rhythm",
        text: "Two posts, on-page edits within the scope, and review guidance go out on a schedule.",
      },
      {
        title: "Report and adjust",
        text: "You see what was done. The next month follows what is still unfinished, not a new sales pitch.",
      },
    ],
    faqs: [
      {
        q: "Do you guarantee first place on Google?",
        a: "No. Rankings depend on Google, your market, and your competitors. The service is the maintenance, the posts, the on-page work, and a report. Anyone who guarantees a map position is selling something this plan is not.",
      },
      {
        q: "Do I have to be in Utah?",
        a: "No. Utah, and the Salt Lake City area in particular, is where the work is focused first. Businesses anywhere in the United States can hire the same monthly scope.",
      },
      {
        q: "Who owns the Google profile?",
        a: "You do. Icepath works inside access you grant. If you cancel, the profile stays yours.",
      },
      {
        q: "Is advertising included?",
        a: "No. This plan does not manage Google Ads or other paid campaigns. It is the organic listing and the pages that support it.",
      },
    ],
    schemaName: "Local visibility",
    schemaPrice: "349",
  },
  {
    slug: "website-care",
    navLabel: "Website Care",
    metaTitle: "Website Maintenance for Small Businesses",
    metaDescription:
      "Website care for $149 a month. Health and uptime monitoring, routine maintenance, 30 minutes of small content changes, and a monthly summary.",
    eyebrow: "Website care",
    title: "Keep the site reliable after launch.",
    lede: "Monitoring, routine maintenance, and a small monthly allowance for content changes, so the technical details are not your second job.",
    price: "$149",
    priceSuffix: "per month",
    priceDetail:
      "A care plan for a site that already exists. New pages and redesigns are separate projects.",
    cardFor: "The site is in good shape, and you want someone else to watch it and make small edits.",
    cardIncludes: [
      "Health checks and uptime monitoring",
      "Routine maintenance",
      "30 minutes of small content changes",
    ],
    cardExcludes: "A new page, a redesign, and the hosting bill are a separate quote.",
    concrete: {
      title: "What the 30 minutes covers",
      intro: "Three ordinary edits fit the month. One kind of request does not.",
      items: [
        { title: "Hours", text: "Holiday hours or a new closing time on a page that already exists." },
        { title: "A photo", text: "Swap an image you provide." },
        { title: "A paragraph", text: "Edit or add a sentence on a current page." },
        {
          title: "A separate quote",
          text: "A new service page, a redesign, or a new feature.",
          separate: true,
        },
      ],
    },
    explanation: [
      "A website that launched cleanly still needs someone to notice when a form breaks, a certificate lapses, or a seasonal phone number is wrong. Website care is that attention, on a small fixed plan.",
      "Thirty minutes a month covers the edits owners actually ask for: a new sentence, a swapped photo you provide, updated hours. It is not a bucket of design time, and unused minutes are not a bank of future projects.",
    ],
    deliverables: [
      {
        title: "Website health checks",
        text: "A look at the pages, the form, and the obvious breakages, on a monthly rhythm rather than after a customer complains.",
      },
      {
        title: "Uptime monitoring",
        text: "The site is watched so an outage is noticed. This is monitoring, not a promised response time in the middle of the night unless a proposal says otherwise.",
      },
      {
        title: "Routine maintenance",
        text: "Platform and dependency updates that are safe to apply, so the site does not sit untouched for a year.",
      },
      {
        title: "30 minutes of small changes",
        text: "Text, images you supply, hours, and similar edits. A new page, a new feature, or a redesign is quoted as its own job.",
      },
      {
        title: "A monthly summary",
        text: "A short note of what was checked, what was changed, and anything that needs a decision from you.",
      },
    ],
    audience: [
      "Owners who have a site they are happy with and do not want to be the person who maintains it.",
      "Businesses that hired Icepath for the original build, and businesses whose site was built by someone else, once we have looked at it.",
      "Teams that want a named monthly limit instead of an open support retainer.",
    ],
    benefits: [
      {
        title: "Problems found earlier",
        text: "A broken form or a down site gets noticed because someone is looking, not because a job was lost.",
      },
      {
        title: "Small edits without a project",
        text: "Hours, a photo, a sentence. The monthly minutes exist so those do not require a new contract.",
      },
      {
        title: "No blank check",
        text: "The plan has a price and a limit. Larger work is discussed before it is done.",
      },
    ],
    process: [
      {
        title: "Look at the site",
        text: "We review how it is hosted, how the form works, and whether care is a fit. Some sites need a rebuild first. We will say so.",
      },
      {
        title: "Put monitoring in place",
        text: "Uptime and a basic health check are connected, using access you control.",
      },
      {
        title: "Handle the month",
        text: "Updates that are safe, plus up to 30 minutes of the small changes you send.",
      },
      {
        title: "Send the summary",
        text: "You get a short record of the month and a note if something is outside the plan.",
      },
    ],
    faqs: [
      {
        q: "What counts as a small content change?",
        a: "Updating hours, swapping a photo you provide, editing a paragraph, or adding a sentence to an existing page. A new service page, a redesign, or a new feature is a separate quote.",
      },
      {
        q: "Do unused minutes roll over?",
        a: "No. The 30 minutes are for that month. They are there so ordinary edits have a home, not so a quarter of work can be saved up.",
      },
      {
        q: "Is hosting included?",
        a: "No. The plan is care, not the hosting bill. If the site is on Vercel or another host, that invoice stays in your account unless a proposal says otherwise.",
      },
      {
        q: "Can you look after a site you did not build?",
        a: "Often, yes, after a look at how it was made. If the site is fragile enough that care would be guesswork, we will recommend a rebuild instead of taking the monthly fee.",
      },
    ],
    schemaName: "Website care",
    schemaPrice: "149",
  },
];

export function serviceBySlug(slug: ServiceContent["slug"]) {
  const service = SERVICES.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

export function serviceMetadata(service: ServiceContent): Metadata {
  const path = `/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: `${service.metaTitle} | Icepath`,
      description: service.metaDescription,
      url: `${SITE_URL}${path}`,
      type: "website",
    },
  };
}

export function serviceJsonLd(service: ServiceContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.schemaName,
    serviceType: service.schemaName,
    description: service.metaDescription,
    url: `${SITE_URL}/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: "Icepath",
      legalName: "Icepath Development, LLC",
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    offers: {
      "@type": "Offer",
      price: service.schemaPrice,
      priceCurrency: "USD",
      description: `${service.price} ${service.priceSuffix}. Final scope is confirmed before work begins.`,
      url: `${SITE_URL}/${service.slug}`,
    },
  };
}
