"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  buttonClasses,
  fieldClassName,
  fieldDarkClassName,
  FieldError,
} from "./ui";

/**
 * Waitlist demonstration. No backend exists: submitting shows an honest
 * demo state and no email address is collected or sent anywhere.
 */
export default function WaitlistForm({ dark = false }: { dark?: boolean }) {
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
        className={`rounded-xl p-4 ${
          dark
            ? "bg-white/5 ring-1 ring-inset ring-white/15"
            : "border border-line bg-paper"
        }`}
        role="status"
      >
        <p
          className={`flex items-start gap-2 text-sm leading-relaxed ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-brand"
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
        className={`text-sm font-medium ${dark ? "text-white" : "text-navy"}`}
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
        className={dark ? fieldDarkClassName : fieldClassName}
      />
      {error ? (
        <FieldError id="waitlist-error">{error}</FieldError>
      ) : null}
      <button
        type="submit"
        className={buttonClasses(
          dark ? "onDark" : "primary",
          "md",
          "mt-3 w-full",
        )}
      >
        Join the waitlist
      </button>
      <p
        className={`mt-2 text-xs leading-relaxed ${dark ? "text-ondark-muted" : "text-muted"}`}
      >
        Demonstration only. No payment is collected and no account is
        created.
      </p>
    </form>
  );
}
