"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { buttonClasses } from "./ui";
import { CONTACT_PATH, NAV_LINKS, SERVICE_LINKS } from "@/lib/site";

function isCurrent(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [servicesPath, setServicesPath] = useState<string | null>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const menuOpen = menuPath === pathname;
  const servicesOpen = servicesPath === pathname;
  const servicesActive = SERVICE_LINKS.some((link) => isCurrent(link.href, pathname));

  useEffect(() => {
    if (!servicesOpen && !menuOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesPath(null);
        setMenuPath(null);
      }
    }
    function onPointer(event: MouseEvent) {
      if (!servicesRef.current?.contains(event.target as Node)) {
        setServicesPath(null);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [servicesOpen, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-night/95 text-snow backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-ice focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-night"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Icepath home" onClick={() => setMenuPath(null)}>
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className={`rounded-md px-3 py-2 text-sm font-medium ${
              pathname === "/" ? "text-snow" : "text-slate hover:text-snow"
            }`}
          >
            Home
          </Link>
          <div className="relative" ref={servicesRef}>
            <button
              type="button"
              className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium ${
                servicesActive || servicesOpen ? "text-snow" : "text-slate hover:text-snow"
              }`}
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesPath(servicesOpen ? null : pathname)}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {servicesOpen ? (
              <div
                id="services-menu"
                className="absolute top-full left-0 mt-2 w-80 rounded-xl border border-white/10 bg-panel p-2 shadow-card"
              >
                {SERVICE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isCurrent(link.href, pathname) ? "page" : undefined}
                    className="block rounded-lg px-3 py-2.5 hover:bg-white/5"
                    onClick={() => setServicesPath(null)}
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium text-snow">{link.label}</span>
                      <span className="shrink-0 text-xs text-ice">{link.price}</span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate">{link.summary}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          {NAV_LINKS.filter((link) => link.href !== "/").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href, pathname) ? "page" : undefined}
              className={`rounded-md px-3 py-2 text-sm font-medium ${
                isCurrent(link.href, pathname) ? "text-snow" : "text-slate hover:text-snow"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link href={CONTACT_PATH} className={buttonClasses("primary")}>
            Get a Free Website Review
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-snow hover:bg-white/10 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuPath(menuOpen ? null : pathname)}
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-night px-4 py-4 lg:hidden"
        >
          <ul className="space-y-1">
            <li>
              <Link href="/" className="block rounded-lg px-3 py-2.5 text-base text-snow" onClick={() => setMenuPath(null)}>
                Home
              </Link>
            </li>
            <li className="px-3 pt-3 text-xs font-semibold tracking-[0.16em] text-slate uppercase">
              Services
            </li>
            {SERVICE_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-2.5"
                  onClick={() => setMenuPath(null)}
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-base text-snow">{link.label}</span>
                    <span className="shrink-0 text-xs text-ice">{link.price}</span>
                  </span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-slate">{link.summary}</span>
                </Link>
              </li>
            ))}
            {NAV_LINKS.filter((link) => link.href !== "/").map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-2.5 text-base text-snow"
                  onClick={() => setMenuPath(null)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <Link href={CONTACT_PATH} className={buttonClasses("primary", "w-full")} onClick={() => setMenuPath(null)}>
                Get a Free Website Review
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
