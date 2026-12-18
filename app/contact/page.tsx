import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { CONTACT_EMAIL, LOCATION, WHATSAPP_CHAT_URL } from "@/lib/constants";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Request a Free SEO Review",
  description: "Share a page to request a free one-page SEO review from TK Digital, or discuss a website project by email or WhatsApp.",
  path: "/contact",
});

type Props = { searchParams: Promise<{ service?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const { service } = await searchParams;
  const requestedService = typeof service === "string" ? service : undefined;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="shell page-intro">
        <h1>Get a free SEO review.</h1>
        <p className="lede">Share one public page and tell us what you want it to do. We’ll identify up to three priorities across search visibility, page clarity and the enquiry flow.</p>
      </section>
      <section className="shell section section-tight contact-layout" id="enquiry" aria-labelledby="enquiry-title">
        <div className="contact-details">
          <h2 id="enquiry-title">Tell us what you need</h2>
          <p>Use the form to prepare a message, or contact us directly to discuss a larger project.</p>
          <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL} <span aria-hidden="true">→</span></a>
          <a className="text-link" href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer">Message on WhatsApp <span aria-hidden="true">→</span></a>
          <p>{LOCATION}</p>
          <Link href="/privacy" className="text-link">How we handle enquiries <span aria-hidden="true">→</span></Link>
        </div>
        <div>
          <ContactForm key={requestedService} requestedService={requestedService} />
          <noscript><style>{".enquiry-form { display: none; }"}</style><p>Send your enquiry directly by email or WhatsApp using the contact links.</p></noscript>
        </div>
      </section>
    </>
  );
}
