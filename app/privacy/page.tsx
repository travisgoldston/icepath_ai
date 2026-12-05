import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { LEGAL_NAME, publicContactEmail } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Icepath Development, LLC handles information submitted through icepath.ai. The site collects inquiry details and does not sell them.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | Icepath",
    description: "How Icepath Development, LLC handles information submitted on icepath.ai.",
    url: "https://icepath.ai/privacy",
    type: "website",
  },
};

export default function PrivacyPage() {
  const email = publicContactEmail();
  return (
    <section className="bg-snow">
      <Container size="narrow" className="py-16 sm:py-24">
        <h1 className="type-h1 text-ink">Privacy Policy</h1>
        <p className="mt-3 text-sm text-quiet">
          {LEGAL_NAME}. Last updated December 5, 2026.
        </p>
        <div className="mt-10 space-y-8 text-sm leading-relaxed text-quiet">
          <section>
            <h2 className="text-lg font-semibold text-ink">Who we are</h2>
            <p className="mt-2">
              Icepath is the brand on this website. {LEGAL_NAME} operates icepath.ai and is the
              company that receives inquiries. This policy describes this marketing site. Project
              agreements cover work done for a client after you hire us.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Information you submit</h2>
            <p className="mt-2">
              The contact form asks for your name, business name, email, the service you are
              interested in, and a short description. Phone and website are optional. If email
              delivery is not connected, the form tells you so and the message is not stored.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">How we use it</h2>
            <p className="mt-2">
              Inquiry details are used to reply and to decide whether a project or monthly plan
              is a fit. We do not sell personal information, and we do not use it for advertising
              profiles.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Who else receives it</h2>
            <p className="mt-2">
              The site is hosted on Vercel. When email delivery is connected, the form is sent
              through Resend to an inbox Icepath controls. Those providers process the message
              so it can be delivered. No other party receives the form.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Cookies and analytics</h2>
            <p className="mt-2">
              This marketing site does not install an analytics product and does not set
              advertising cookies. The host may keep ordinary server logs, such as the address of
              a request, to operate and secure the site.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">How long we keep it</h2>
            <p className="mt-2">
              Messages live in the email inbox they were delivered to. They are kept while a
              conversation or a project is active, and for a reasonable period after, unless you
              ask us to delete them sooner.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Your requests</h2>
            <p className="mt-2">
              You can ask for a copy of an inquiry or ask us to delete it
              {email ? (
                <>
                  {" "}
                  by emailing{" "}
                  <a className="font-semibold text-ink underline" href={`mailto:${email}`}>
                    {email}
                  </a>
                </>
              ) : (
                " through the contact form"
              )}
              . We will not keep a message we no longer need in order to answer you or to meet a
              legal duty.
            </p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Children</h2>
            <p className="mt-2">This site is for business owners. It is not directed at children.</p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-ink">Changes</h2>
            <p className="mt-2">
              If this policy changes, the date at the top of the page changes with it.
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
