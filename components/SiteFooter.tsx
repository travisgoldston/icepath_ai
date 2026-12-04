import Link from "next/link";
import { Container } from "./ui";
import {
  COPYRIGHT_YEAR,
  FOOTER_COMPANY_LINKS,
  FOOTER_PRODUCT_LINKS,
  FOOTER_RESOURCE_LINKS,
  TAGLINE,
} from "@/lib/site";

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold tracking-wide text-white uppercase">
        {heading}
      </h2>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) =>
          link.external ? (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-ondark transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ) : (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-sm text-ondark transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  const year = COPYRIGHT_YEAR;
  return (
    <footer className="bg-navy text-ondark">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <img
              src="/logo-lockup.png"
              alt="Icepath"
              width={97}
              height={64}
              className="h-16 w-auto"
            />
            <p className="mt-4 text-sm font-semibold tracking-[0.18em] text-brand">
              {TAGLINE}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ondark">
              Practical software that helps small and midsize businesses
              understand where they stand online and decide what to do next.
            </p>
          </div>
          <FooterColumn heading="Product" links={FOOTER_PRODUCT_LINKS} />
          <FooterColumn heading="Company" links={FOOTER_COMPANY_LINKS} />
          <FooterColumn heading="Resources" links={FOOTER_RESOURCE_LINKS} />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright {year} Icepath. All rights reserved.</p>
          <p>
            Social profiles coming soon.{" "}
            <span className="text-ondark-muted">
              Follow along at icepath.ai for now.
            </span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
