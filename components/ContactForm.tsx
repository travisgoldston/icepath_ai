"use client";

import { useState } from "react";
import { CheckCircle2, Info } from "lucide-react";
import {
  buttonClasses,
  fieldClassName,
  FieldError,
} from "./ui";

type Fields = { name: string; email: string; company: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

/**
 * Contact form demonstration. No backend exists: submitting shows an
 * honest demo state and nothing is delivered anywhere.
 */
export default function ContactForm() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!fields.name.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Enter a valid business email address.";
    }
    if (!fields.message.trim()) next.message = "Enter a message.";
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  }

  if (done) {
    return (
      <div
        className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8"
        role="status"
      >
        <p className="flex items-start gap-3 text-base leading-relaxed text-navy">
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
            aria-hidden="true"
          />
          <span>
            <span className="font-semibold">
              This form is a demonstration.
            </span>{" "}
            No message was delivered — Icepath does not have a contact inbox
            wired up yet. Your words were not sent or stored anywhere.
          </span>
        </p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setFields({ name: "", email: "", company: "", message: "" });
            setErrors({});
          }}
          className={buttonClasses("primary", "md", "mt-6")}
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8"
    >
      <p className="flex items-start gap-2.5 rounded-xl bg-frost p-4 text-sm leading-relaxed text-deep">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-glacier" aria-hidden="true" />
        <span>
          This form is a demonstration. Messages are not delivered yet — no
          backend is connected.
        </span>
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium text-navy">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className={fieldClassName}
          />
          {errors.name ? (
            <FieldError id="contact-name-error">{errors.name}</FieldError>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="text-sm font-medium text-navy">
            Business email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@yourbusiness.com"
            className={fieldClassName}
          />
          {errors.email ? (
            <FieldError id="contact-email-error">{errors.email}</FieldError>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-company" className="text-sm font-medium text-navy">
          Company <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={fields.company}
          onChange={(e) => set("company", e.target.value)}
          placeholder="Your business name"
          className={fieldClassName}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="contact-message" className="text-sm font-medium text-navy">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="What would you like to talk about?"
          className={`${fieldClassName} resize-y`}
        />
        {errors.message ? (
          <FieldError id="contact-message-error">{errors.message}</FieldError>
        ) : null}
      </div>

      <button
        type="submit"
        className={buttonClasses("primary", "md", "mt-6 w-full sm:w-auto")}
      >
        Send message
      </button>
    </form>
  );
}
