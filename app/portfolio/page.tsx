import { CaseStudy } from "@/components/CaseStudy";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Website & SEO Project Portfolio",
  description: "Explore TK Digital’s City Center B-17 project, a rental website designed to help visitors compare spaces and request viewings in Islamabad.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Work", path: "/portfolio" }])} />
      <section className="shell page-intro">
        <h1>Selected work.</h1>
        <p className="lede">Explore the decisions behind the City Center B-17 leasing site, then try the experience on the live website.</p>
      </section>
      <section className="shell section section-tight" aria-labelledby="projects">
        <h2 id="projects" className="visually-hidden">Projects</h2><CaseStudy />
      </section>
      <CTASection />
    </>
  );
}
