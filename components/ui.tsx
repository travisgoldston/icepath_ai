import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { ANALYZER_URL } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({
  children,
  size = "default",
  className = "",
}: {
  children: ReactNode;
  size?: "default" | "narrow";
  className?: string;
}) {
  const width = size === "narrow" ? "max-w-3xl" : "max-w-6xl";
  return (
    <div className={`mx-auto w-full ${width} px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

/**
 * One section rhythm for the whole site: generous vertical padding,
 * white/paper alternation, hairlines only on paper sections that sit
 * between white ones. Page heroes use PageHero, not Section.
 */
export function Section({
  children,
  tone = "white",
  divided = false,
  id,
  size = "default",
}: {
  children: ReactNode;
  tone?: "white" | "paper";
  divided?: boolean;
  id?: string;
  size?: "default" | "narrow";
}) {
  return (
    <section
      id={id}
      className={`${tone === "paper" ? "bg-paper" : "bg-white"} ${divided ? "border-y border-line" : ""} scroll-mt-20`}
    >
      <Container size={size} className="py-20 sm:py-28">
        {children}
      </Container>
    </section>
  );
}

/**
 * Page-top hero. Centered, on paper, with a pill eyebrow. `children`
 * renders below the copy at whatever width the page chooses.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  footnote,
  note,
  actions,
  size = "h1",
  children,
}: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  footnote?: ReactNode;
  note?: string;
  actions?: ReactNode;
  size?: "display" | "h1";
  children?: ReactNode;
}) {
  return (
    <section className="bg-paper">
      <Container className="pt-16 pb-16 sm:pt-24 sm:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow variant="pill">{eyebrow}</Eyebrow>
          <h1
            className={`mt-5 text-balance text-navy ${size === "display" ? "type-display" : "type-h1"}`}
          >
            {title}
          </h1>
          {description ? (
            <div className="type-lead mx-auto mt-5 max-w-2xl text-pretty text-body">
              {description}
            </div>
          ) : null}
          {footnote ? <div className="mt-6">{footnote}</div> : null}
          {actions ? (
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {actions}
            </div>
          ) : null}
          {note ? <p className="mt-4 text-sm text-muted">{note}</p> : null}
        </div>
        {children}
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons — the only button styles on the site. Native <button>      */
/* elements (form submits) reuse buttonClasses so they cannot drift.  */
/* Variants: primary / secondary / ghost on light surfaces;           */
/* onDark / ghostOnDark on navy surfaces. Sizes: sm / md / lg.        */
/* ------------------------------------------------------------------ */

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "onDark"
  | "ghostOnDark";
export type ButtonSize = "sm" | "md" | "lg";

const BUTTON_VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white shadow-card hover:bg-deep",
  secondary:
    "bg-white text-navy ring-1 ring-line hover:bg-paper focus-visible:outline-glacier",
  ghost: "text-navy hover:bg-paper focus-visible:outline-glacier",
  onDark:
    "bg-white text-navy shadow-card hover:bg-frost focus-visible:outline-white",
  ghostOnDark: "text-white hover:bg-white/10 focus-visible:outline-white",
};

const BUTTON_SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
) {
  return `inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${BUTTON_VARIANT_STYLES[variant]} ${BUTTON_SIZE_STYLES[size]} ${className}`;
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  ariaLabel,
  onClick,
}: ButtonProps) {
  const common = buttonClasses(variant, size, className);
  if (external) {
    return (
      <a href={href} className={common} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={common} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Type                                                                */
/* ------------------------------------------------------------------ */

/**
 * The one audit CTA. Every primary audit call-to-action on the site
 * points at the REAL analyzer (icepath.app/analyze) and uses this
 * component, so the destination and the external-link treatment can
 * never drift. The on-site /audit route is a labeled sample preview,
 * not the conversion goal.
 */
export function AuditCta({
  label = "Run Your Free Audit",
  variant = "primary",
  size = "md",
  className = "",
  ariaLabel,
  onClick,
}: {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  ariaLabel?: string;
  onClick?: () => void;
}) {
  return (
    <Button
      href={ANALYZER_URL}
      external
      variant={variant}
      size={size}
      className={className}
      ariaLabel={ariaLabel}
      onClick={onClick}
    >
      {label}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </Button>
  );
}

export function Eyebrow({
  children,
  variant = "plain",
}: {
  children: ReactNode;
  variant?: "plain" | "pill";
}) {
  if (variant === "pill") {
    return (
      <p className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold tracking-[0.18em] text-deep uppercase ring-1 ring-line">
        {children}
      </p>
    );
  }
  return (
    <p className="text-xs font-semibold tracking-[0.18em] text-deep uppercase">
      {children}
    </p>
  );
}

/**
 * The closing band used at the end of primary pages. One navy panel,
 * one primary action, optional plain-language note.
 */
export function ClosingBand({
  title,
  description,
  note,
  children,
}: {
  title: string;
  description?: ReactNode;
  note?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="bg-white">
      <Container className="pt-0 pb-20 sm:pb-28">
        <div className="overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center sm:px-12">
          <h2 className="type-h2 mx-auto max-w-xl text-balance text-white">
            {title}
          </h2>
          {description ? (
            <p className="type-lead mx-auto mt-4 max-w-xl text-pretty text-ondark">
              {description}
            </p>
          ) : null}
          {children ? (
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {children}
            </div>
          ) : null}
          {note ? (
            <div className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ondark-muted">
              {note}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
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
      <h2 className="type-h2 mt-3 text-balance text-navy">{title}</h2>
      {description ? (
        <p className="type-lead mt-4 text-pretty text-body">{description}</p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Badges, cards, forms                                                */
/* ------------------------------------------------------------------ */

/**
 * Marks a block as demonstration data. Every metric block on the
 * marketing site that shows invented numbers must carry one. Quiet by
 * design — a frost chip, not a warning — but unmistakable.
 */
export function SampleBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-frost px-2 py-0.5 text-[11px] font-medium text-deep ring-1 ring-inset ring-mist ${className}`}
      title="Demonstration data — not a measurement of any real business."
    >
      Sample data
    </span>
  );
}

export function Card({
  children,
  tone = "white",
  className = "",
}: {
  children: ReactNode;
  tone?: "white" | "navy";
  className?: string;
}) {
  if (tone === "navy") {
    return (
      <div className={`rounded-2xl bg-navy shadow-card ${className}`}>
        {children}
      </div>
    );
  }
  return (
    <div
      className={`rounded-2xl border border-line bg-white shadow-card ${className}`}
    >
      {children}
    </div>
  );
}

/** Shared form field styles. One input language for every form. */
export const fieldClassName =
  "mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted focus:border-glacier";

/** Large variant for the audit URL input: 16px text avoids iOS auto-zoom. */
export const fieldLargeClassName =
  "w-full rounded-lg border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted focus:border-glacier";

export const fieldDarkClassName =
  "mt-1.5 w-full rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-ondark-muted focus:border-brand";

export function FieldError({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-error">
      {children}
    </p>
  );
}
