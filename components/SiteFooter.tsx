import Link from "next/link";
import Logo from "./Logo";
import { Container } from "./ui";
import {
  COPYRIGHT_YEAR,
  LEGAL_NAME,
  SERVICE_LINKS,
  TAGLINE,
  publicContactEmail,
} from "@/lib/site";

export default function SiteFooter() {
  const email = publicContactEmail();
  return (
    <footer className="border-t border-white/10 bg-night text-slate">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-snow">{TAGLINE}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              Websites, local visibility, and digital systems for service businesses.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-snow uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-snow">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold tracking-[0.16em] text-snow uppercase">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-snow">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-snow">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-snow">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-snow">
                  Terms
                </Link>
              </li>
              {email ? (
                <li>
                  <a href={`mailto:${email}`} className="hover:text-snow">
                    {email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-white/10 pt-6 text-sm">
          <p>
            © {COPYRIGHT_YEAR} {LEGAL_NAME}. All rights reserved.
          </p>
          <p className="mt-1">Icepath is the brand. {LEGAL_NAME} is the company behind it.</p>
        </div>
      </Container>
    </footer>
  );
}
