import Link from "next/link";
import { Hero } from "@/components/Hero";
import { CaseStudy } from "@/components/CaseStudy";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { ServicesGrid } from "@/components/ServicesGrid";
import { DEFAULT_META_DESCRIPTION, DEFAULT_META_TITLE } from "@/lib/constants";
import { buildPageMetadata, homeJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: DEFAULT_META_TITLE, description: DEFAULT_META_DESCRIPTION, path: "/", absolute: true,
});

const process = [
  { title: "Review the site", description: "Start with your offer, target customers and how the site performs today." },
  { title: "Agree on priorities", description: "Get a written scope that explains what to fix or build, and in what order." },
  { title: "Build and verify", description: "Test the work on real pages, then review search visibility and enquiries as data comes in." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <Hero />
      <section className="section ruled">
        <div className="shell">
          <div className="section-heading">
            <h2>How we can help</h2>
            <p>Start with a specific search problem or scope a complete website build.</p>
          </div>
          <ServicesGrid />
        </div>
      </section>
      <section className="section cool-section">
        <div className="shell">
          <div className="section-heading"><h2>Selected work</h2></div>
          <CaseStudy />
        </div>
      </section>
      <section className="section">
        <div className="shell">
          <div className="section-heading"><h2>How a project works</h2></div>
          <ol className="process-grid">
            {process.map(({ title, description }) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
          </ol>
          <div className="resource-callout">
            <h3>Checking your own site?</h3>
            <Link prefetch={false} className="text-link" href="/resources/local-seo-checklist">Read the local SEO checklist <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
