"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import LogoMark from "./LogoMark";
import { AuditCta } from "./ui";
import { APP_URL, NAV_LINKS, type NavLink } from "@/lib/site";

export function LogoLockup({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className="h-8 w-8 shrink-0" />
      <span
        className={`text-xl font-semibold tracking-tight lowercase ${dark ? "text-white" : "text-navy"}`}
      >
        icepath
      </span>
    </span>
  );
}

function isActiveLink(href: string, pathname: string) {
  if (href.includes("#")) return false;
  return pathname === href;
}

function NavAnchor({
  link,
  pathname,
  className,
  onNavigate,
}: {
  link: NavLink;
  pathname: string;
  className: string;
  onNavigate?: () => void;
}) {
  const active = isActiveLink(link.href, pathname);
  const classes = `${className} ${
    active
      ? "bg-white/10 font-semibold text-white"
      : "font-medium text-ondark hover:bg-white/10 hover:text-white"
  }`;

  if (link.href.includes("#")) {
    return (
      <a href={link.href} className={classes} onClick={onNavigate}>
        {link.label}
      </a>
    );
  }

  return (
    <Link
      href={link.href}
      aria-current={active ? "page" : undefined}
      className={classes}
      onClick={onNavigate}
    >
      {link.label}
    </Link>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  // The menu is open only while this matches the current path, so a
  // navigation closes it without an effect that sets state.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  function closeMenu() {
    setOpenPath(null);
  }

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenPath(null);
    }
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 text-white backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Icepath home" onClick={closeMenu}>
          <LogoLockup dark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavAnchor
              key={link.href}
              link={link}
              pathname={pathname}
              className="rounded-md px-3 py-2 text-sm transition-colors duration-200"
            />
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={APP_URL}
            className="rounded-md px-3 py-2 text-sm font-medium text-ondark transition-colors duration-200 hover:bg-white/10 hover:text-white"
          >
            Sign In
            <span className="sr-only"> at icepath.app</span>
          </a>
          <AuditCta label="Run Free Audit" size="sm" variant="onDark" />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors duration-200 hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-navy px-4 pt-2 pb-5 sm:px-6 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <NavAnchor
                  link={link}
                  pathname={pathname}
                  onNavigate={closeMenu}
                  className="block rounded-lg px-3 py-2.5 text-base transition-colors duration-200"
                />
              </li>
            ))}
            <li className="border-t border-white/10 pt-1">
              <a
                href={APP_URL}
                onClick={closeMenu}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-ondark transition-colors duration-200 hover:bg-white/10 hover:text-white"
              >
                Sign In
                <span className="sr-only"> at icepath.app</span>
              </a>
            </li>
            <li className="pt-2">
              <AuditCta
                label="Run Free Audit"
                variant="onDark"
                className="w-full"
                onClick={closeMenu}
              />
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
