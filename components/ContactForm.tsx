"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { buttonClasses } from "./ui";
import {
  INQUIRY_SERVICES,
  validateInquiry,
  type InquiryInput,
  type InquiryService,
} from "@/lib/site";

const EMPTY: InquiryInput = {
  name: "",
  business: "",
  email: "",
  phone: "",
  website: "",
  service: "",
  message: "",
};

const FIELD =
  "mt-1.5 w-full rounded-lg border border-hairline bg-white px-3.5 py-2.5 text-base text-ink placeholder:text-quiet";

function serviceFromQuery(value: string | null): InquiryService | "" {
  if (value === "websites") return "Website development";
  if (value === "local-seo") return "Local visibility";
  if (value === "website-care") return "Website care";
  return "";
}

export default function ContactForm() {
  const params = useSearchParams();
  const serviceQuery = params.get("service") ?? "";
  return <InquiryForm key={serviceQuery} preset={serviceFromQuery(serviceQuery)} />;
}

function InquiryForm({ preset }: { preset: InquiryService | "" }) {
  const [fields, setFields] = useState<InquiryInput>({ ...EMPTY, service: preset });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryInput, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function set<K extends keyof InquiryInput>(key: K, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const next = validateInquiry(fields);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setStatus("idle");
      return;
    }
    setStatus("submitting");
    setErrorMessage("");
    const honeypot = (
      document.getElementById("company-fax") as HTMLInputElement | null
    )?.value;
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, companyFax: honeypot ?? "" }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (data.ok) {
        setStatus("success");
        return;
      }
      setStatus("error");
      setErrorMessage(
        data.error === "not_configured"
          ? "This form is not connected to an inbox yet, so the message was not sent and was not stored."
          : "The message could not be sent. Nothing was delivered. Try again in a moment.",
      );
    } catch {
      setStatus("error");
      setErrorMessage("The message could not be sent. Check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-hairline bg-white p-6 shadow-card sm:p-8" role="status">
        <h2 className="text-xl font-semibold text-ink">Message sent.</h2>
        <p className="mt-2 text-sm leading-relaxed text-quiet">
          We have it, and we will reply by email. If the project is a fit, the next step is a
          short conversation about scope.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-2xl border border-hairline bg-white p-6 shadow-card sm:p-8"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company-fax">Leave this blank</label>
        <input id="company-fax" name="companyFax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" ? (
        <p role="alert" className="mb-5 rounded-lg bg-red-50 px-3 py-2 text-sm text-error">
          {errorMessage}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="inquiry-name"
          label="Name"
          value={fields.name}
          error={errors.name}
          autoComplete="name"
          onChange={(value) => set("name", value)}
        />
        <Field
          id="inquiry-business"
          label="Business name"
          value={fields.business}
          error={errors.business}
          autoComplete="organization"
          onChange={(value) => set("business", value)}
        />
        <Field
          id="inquiry-email"
          label="Email"
          type="email"
          value={fields.email}
          error={errors.email}
          autoComplete="email"
          onChange={(value) => set("email", value)}
        />
        <Field
          id="inquiry-phone"
          label="Phone"
          optional
          type="tel"
          value={fields.phone}
          error={errors.phone}
          autoComplete="tel"
          onChange={(value) => set("phone", value)}
        />
      </div>

      <div className="mt-5">
        <Field
          id="inquiry-website"
          label="Website"
          optional
          value={fields.website}
          error={errors.website}
          autoComplete="url"
          placeholder="yourbusiness.com"
          onChange={(value) => set("website", value)}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="inquiry-service" className="text-sm font-medium text-ink">
          Service of interest
        </label>
        <select
          id="inquiry-service"
          name="service"
          value={fields.service}
          onChange={(event) => set("service", event.target.value)}
          aria-invalid={errors.service ? true : undefined}
          aria-describedby={errors.service ? "inquiry-service-error" : undefined}
          className={FIELD}
        >
          <option value="">Choose one</option>
          {INQUIRY_SERVICES.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
        {errors.service ? (
          <p id="inquiry-service-error" role="alert" className="mt-1.5 text-sm text-error">
            {errors.service}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label htmlFor="inquiry-message" className="text-sm font-medium text-ink">
          What do you need?
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={5}
          value={fields.message}
          onChange={(event) => set("message", event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "inquiry-message-error" : undefined}
          placeholder="The services you offer, the site you have now, and what you want to change."
          className={`${FIELD} resize-y`}
        />
        {errors.message ? (
          <p id="inquiry-message-error" role="alert" className="mt-1.5 text-sm text-error">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className={buttonClasses("primary", "mt-6 w-full sm:w-auto")}
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  optional = false,
  type = "text",
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  optional?: boolean;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}{" "}
        {optional ? <span className="font-normal text-quiet">(optional)</span> : null}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={FIELD}
      />
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
