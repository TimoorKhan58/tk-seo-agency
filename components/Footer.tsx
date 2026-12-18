import Link from "next/link";
import { CONTACT_EMAIL, LOCATION, SITE_NAME, WHATSAPP_CHAT_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
            <span className="brand-mark" aria-hidden="true" />{SITE_NAME}
          </Link>
          <p>Independent SEO and web development studio.<br />Based in {LOCATION}.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/services">Services</Link>
          <Link href="/portfolio">Selected work</Link>
          <Link href="/resources/local-seo-checklist">Local SEO checklist</Link>
        </nav>
        <div className="footer-links">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={WHATSAPP_CHAT_URL} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">→</span></a>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
      <div className="shell footer-bottom"><p>© {new Date().getFullYear()} {SITE_NAME}</p></div>
    </footer>
  );
}
