import { CONTACT_EMAIL } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy",
  description: "How TK Digital handles project enquiries and website analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="shell page-intro prose">
      <h1>Privacy.</h1>
      <h2>Project enquiries</h2>
      <p>The enquiry builder prepares a message in your browser. If you choose WhatsApp or email, the draft opens in that service. Use that service to review and send it. Avoid including passwords or private website links.</p>
      <p>TK Digital uses the details you send to respond, review your request and discuss project delivery. WhatsApp and your email provider handle messages under their own privacy policies.</p>
      <h2>Website analytics</h2>
      <p>The production site uses Vercel Web Analytics to understand page visits and traffic sources. Enquiry text and form fields are excluded from analytics events.</p>
      <h2>Contact</h2>
      <p>Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with questions about your information or to ask for deletion.</p>
    </section>
  );
}
