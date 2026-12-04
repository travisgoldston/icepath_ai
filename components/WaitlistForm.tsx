"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

/**
 * Waitlist demonstration. No backend exists: submitting shows an honest
 * demo state and no email address is collected or sent anywhere.
 */
export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Enter a valid business email address.");
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <div
        className="rounded-xl border border-line bg-paper p-4"
        role="status"
      >
        <p className="flex items-start gap-2 text-sm leading-relaxed text-navy">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-glacier"
            aria-hidden="true"
          />
          <span>
            <span className="font-semibold">Waitlist demonstration.</span> No
            email was collected or sent — Icepath Intelligence is not
            accepting waitlist signups yet. Check back when the product
            launches.
          </span>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <label
        htmlFor="waitlist-email"
        className="text-sm font-medium text-navy"
      >
        Business email
      </label>
      <input
        id="waitlist-email"
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "waitlist-error" : undefined}
        placeholder="you@yourbusiness.com"
        className="mt-1.5 w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-glacier"
      />
      {error ? (
        <p id="waitlist-error" role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        className="mt-3 w-full rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-deep"
      >
        Join the waitlist
      </button>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">
        Demonstration only. No payment is collected and no account is
        created.
      </p>
    </form>
  );
}
