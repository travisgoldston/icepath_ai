"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import LogoMark from "./LogoMark";
import { Button } from "./ui";
import { APP_URL, NAV_LINKS } from "@/lib/site";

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
  if (href === "/#how-it-works") return pathname === "/";
  return pathname === href;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open ]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-navy focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Icepath home" onClick={() => setOpen(false)}>
          <LogoLockup />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActiveLink(link.href, pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
                  active
                    ? "bg-paper font-semibold text-navy"
                    : "font-medium text-body hover:bg-paper hover:text-navy"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={APP_URL}
            className="rounded-md px-3 py-2 text-sm font-medium text-body transition-colors duration-200 hover:bg-paper hover:text-navy"
          >
            Sign In
          </a>
          <Button href="/audit" size="sm">
            Run Free Audit
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy transition-colors duration-200 hover:bg-paper lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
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
          className="border-t border-line bg-white px-4 pt-2 pb-5 shadow-raised sm:px-6 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.href, pathname);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2.5 text-base transition-colors duration-200 hover:bg-paper ${
                      active ? "font-semibold text-navy" : "font-medium text-body"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="border-t border-line pt-1">
              <a
                href={APP_URL}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-body transition-colors duration-200 hover:bg-paper"
              >
                Sign In
              </a>
            </li>
            <li className="pt-2">
              <Button
                href="/audit"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                Run Free Audit
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
