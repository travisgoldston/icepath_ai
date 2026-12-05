import Link from "next/link";
import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow";
}) {
  const width = size === "narrow" ? "max-w-3xl" : "max-w-6xl";
  return (
    <div className={`mx-auto w-full ${width} px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "ice",
}: {
  children: ReactNode;
  tone?: "ice" | "quiet";
}) {
  const color = tone === "ice" ? "text-ice" : "text-quiet";
  return (
    <p className={`text-xs font-semibold tracking-[0.18em] uppercase ${color}`}>
      {children}
    </p>
  );
}

type ButtonVariant = "primary" | "secondary" | "secondaryLight";

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: "bg-ice text-night hover:bg-mist",
  secondary: "border border-white/20 text-snow hover:bg-white/10",
  secondaryLight: "border border-hairline bg-white text-ink hover:bg-snow",
};

export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
  return `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-200 ${BUTTON_STYLES[variant]} ${className}`;
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, className)}>
      {children}
    </Link>
  );
}

export function Section({
  id,
  children,
  tone = "light",
  className = "",
}: {
  id?: string;
  children: ReactNode;
  tone?: "light" | "white" | "night";
  className?: string;
}) {
  const bg =
    tone === "night" ? "bg-night text-snow" : tone === "white" ? "bg-white" : "bg-snow";
  return (
    <section id={id} className={`${bg} scroll-mt-20 ${className}`}>
      <Container className="py-20 sm:py-28">{children}</Container>
    </section>
  );
}

export function FaqList({
  items,
  tone = "light",
}: {
  items: { q: string; a: string }[];
  tone?: "light" | "night";
}) {
  const question = tone === "night" ? "text-snow" : "text-ink";
  const answer = tone === "night" ? "text-slate" : "text-quiet";
  const rule = tone === "night" ? "border-white/10" : "border-hairline";
  return (
    <div className={`border-y ${rule}`}>
      {items.map((item) => (
        <details key={item.q} className={`group border-b ${rule} last:border-b-0`}>
          <summary
            className={`flex cursor-pointer items-center justify-between gap-4 py-5 text-base font-semibold ${question}`}
          >
            {item.q}
            <span className={tone === "night" ? "text-ice" : "text-glacier"} aria-hidden="true">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">–</span>
            </span>
          </summary>
          <p className={`max-w-3xl pb-5 text-sm leading-relaxed ${answer}`}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
