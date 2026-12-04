import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light" | "ghostLight";
  external?: boolean;
  className?: string;
  ariaLabel?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const styles = {
    primary:
      "bg-navy text-white shadow-sm hover:bg-deep focus-visible:outline-glacier",
    secondary:
      "bg-white text-navy ring-1 ring-line hover:bg-paper focus-visible:outline-glacier",
    ghost: "text-navy hover:bg-paper focus-visible:outline-glacier",
    light:
      "bg-white text-navy shadow-sm hover:bg-frost focus-visible:outline-white",
    ghostLight:
      "text-white hover:bg-white/10 focus-visible:outline-white",
  }[variant];
  const common = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${styles} ${className}`;
  if (external) {
    return (
      <a href={href} className={common} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={common} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-[0.18em] text-glacier uppercase">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}) {
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`max-w-2xl ${alignClass}`}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-navy sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-pretty text-slate-600 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Marks a block as demonstration data. Every metric block on the
 * marketing site that shows invented numbers must carry one.
 */
export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-dashed border-glacier/60 bg-frost px-2 py-0.5 text-[11px] font-semibold tracking-wide text-glacier uppercase ${className}`}
      title="Demonstration data — not a measurement of any real business."
    >
      Sample data
    </span>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-line bg-white shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}
