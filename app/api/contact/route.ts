import { validateInquiry, type InquiryInput } from "@/lib/site";

export async function POST(request: Request) {
  let body: Partial<InquiryInput> & { companyFax?: string };
  try {
    body = (await request.json()) as Partial<InquiryInput> & { companyFax?: string };
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  if (typeof body.companyFax === "string" && body.companyFax.trim()) {
    return Response.json({ ok: true });
  }

  const input: InquiryInput = {
    name: String(body.name ?? ""),
    business: String(body.business ?? ""),
    email: String(body.email ?? ""),
    phone: String(body.phone ?? ""),
    website: String(body.website ?? ""),
    service: String(body.service ?? ""),
    message: String(body.message ?? ""),
  };
  const errors = validateInquiry(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, error: "invalid", fields: errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const text = [
    `Name: ${input.name.trim()}`,
    `Business: ${input.business.trim()}`,
    `Email: ${input.email.trim()}`,
    `Phone: ${input.phone.trim() || "—"}`,
    `Website: ${input.website.trim() || "—"}`,
    `Service: ${input.service}`,
    "",
    input.message.trim(),
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: input.email.trim(),
      subject: `Icepath inquiry from ${input.business.trim()}`,
      text,
    }),
  });

  if (!response.ok) {
    return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
