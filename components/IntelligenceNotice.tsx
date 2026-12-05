import Link from "next/link";

/**
 * Intelligence is not accepting signups. Nothing is collected and nothing
 * is sent. The free audit is the working product.
 */
export default function IntelligenceNotice({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={
        dark
          ? "rounded-xl bg-white/5 p-4 ring-1 ring-inset ring-white/15"
          : "rounded-xl border border-line bg-paper p-4"
      }
    >
      <p className={`text-sm font-semibold ${dark ? "text-white" : "text-navy"}`}>
        Signup is not open.
      </p>
      <p
        className={`mt-1.5 text-sm leading-relaxed ${dark ? "text-ondark" : "text-body"}`}
      >
        Icepath is not collecting an email or a payment for Intelligence.
        The free audit is the product you can use today.
      </p>
      <p className="mt-3">
        <Link
          href="/contact"
          className={`text-sm font-semibold underline underline-offset-2 ${
            dark ? "text-white decoration-white/40" : "text-navy decoration-line"
          }`}
        >
          Questions? Contact Icepath.
        </Link>
      </p>
    </div>
  );
}
