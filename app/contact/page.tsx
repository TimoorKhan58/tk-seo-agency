import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { ContactForm } from "@/components/ContactForm";
import { buildPageMetadata } from "@/lib/seo";
import {
  CONTACT_EMAIL,
  LOCATION,
  SITE_NAME,
  WHATSAPP_CHAT_URL,
  WORKING_HOURS,
} from "@/lib/constants";

export const metadata: Metadata = buildPageMetadata({
  title: `Contact ${SITE_NAME}`,
  description:
    `Contact ${SITE_NAME} for SEO, web development, and audits — WhatsApp, email, and project form. Based in Islamabad; serving global clients.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-primary/10 bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Start Your Project Today
          </h1>
          <p className="mt-5 max-w-2xl text-muted sm:text-lg">
            Minimal friction: message us on WhatsApp, send a quick email, or use
            the form — we reply within one business day.
          </p>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-lg font-semibold text-primary">
              Direct lines
            </h2>
            <ul className="mt-4 space-y-4 text-sm text-muted sm:text-base">
              <li>
                <span className="font-semibold text-foreground">WhatsApp: </span>
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  Click to chat
                </a>
              </li>
              <li>
                <span className="font-semibold text-foreground">Email: </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-primary underline-offset-4 hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <span className="font-semibold text-foreground">Location: </span>
                {LOCATION}
              </li>
              <li>
                <span className="font-semibold text-foreground">Hours: </span>
                {WORKING_HOURS}
              </li>
            </ul>
            <a
              href={WHATSAPP_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-2xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition hover:brightness-105"
            >
              WhatsApp click-to-chat
            </a>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-primary">Email form</h2>
            <p className="mt-2 text-sm text-muted">
              Share your goals — we’ll follow up with next steps and a proposed
              timeline.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Prefer voice or screen-share?"
        description="We’ll walk through your site live and prioritize what moves rankings first."
        primaryLabel="WhatsApp Now"
      />
    </>
  );
}
