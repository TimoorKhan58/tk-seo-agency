import Link from "next/link";
import { auditPath } from "@/lib/services";

export function CTASection() {
  return (
    <section className="shell cta-section">
      <div className="cta-panel">
        <div>
          <h2>What should you fix first?</h2>
          <p>Share a public URL and tell us what you want the page to do. We’ll review it and point you to up to three priorities.</p>
        </div>
        <Link prefetch={false} className="button button-invert" href={auditPath}>Get a free SEO audit <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
