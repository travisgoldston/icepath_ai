import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogoLockup } from "./SiteHeader";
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
        {links.map((link) => {
          const className =
            "text-sm text-ondark transition-colors duration-200 hover:text-white";
          if (link.external) {
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`inline-flex items-center gap-1 ${className}`}
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only"> on icepath.app</span>
                </a>
              </li>
            );
          }
          if (link.href.includes("#")) {
            return (
              <li key={link.label}>
                <a href={link.href} className={className}>
                  {link.label}
                </a>
              </li>
            );
          }
          return (
            <li key={link.label}>
              <Link href={link.href} className={className}>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="bg-navy text-ondark">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <LogoLockup dark />
            <p className="mt-4 text-sm font-semibold tracking-[0.18em] text-brand">
              {TAGLINE}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ondark">
              Practical software that helps businesses understand where they
              stand online and decide what to do next.
            </p>
          </div>
          <FooterColumn heading="Product" links={FOOTER_PRODUCT_LINKS} />
          <FooterColumn heading="Company" links={FOOTER_COMPANY_LINKS} />
          <FooterColumn heading="Resources" links={FOOTER_RESOURCE_LINKS} />
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-ondark-muted">
          <p>© {COPYRIGHT_YEAR} Icepath. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
