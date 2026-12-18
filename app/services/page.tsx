import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { ServicesGrid } from "@/components/ServicesGrid";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "SEO & Website Development Services",
  description: "Explore local SEO, technical audits, website development and international SEO from TK Digital, an independent studio based in Islamabad.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <section className="shell page-intro">
        <h1>SEO and website development services.</h1>
        <p className="lede">Choose a focused review, improve an existing website or build a new one. Every project starts with a written scope and a way to verify delivery.</p>
      </section>
      <section className="shell section section-tight" aria-labelledby="service-options">
        <h2 className="section-heading" id="service-options">Explore services</h2>
        <ServicesGrid />
      </section>
      <CTASection />
    </>
  );
}
