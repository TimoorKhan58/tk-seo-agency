import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { FOUNDER_SITE_URL } from "@/lib/constants";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Timoor Khan & TK Digital",
  description: "Meet Timoor Khan, software engineer and founder of TK Digital, an independent SEO and web development studio in Islamabad.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <section className="shell page-intro">
        <h1>Meet Timoor Khan.</h1>
        <p className="lede">I’m a software engineer based in Islamabad and the founder of TK Digital. I build websites for businesses that need people to find their services, understand the offer and get in touch.</p>
        <a className="text-link" href={FOUNDER_SITE_URL}>Visit my developer portfolio <span aria-hidden="true">→</span></a>
      </section>
      <section className="section cool-section"><div className="shell prose">
        <h2>How I work</h2>
        <p>I start by looking at what customers need to know before they enquire. Then I review the site’s pages, technical setup and enquiry flow to see where the work will make the most difference.</p>
        <p>You’ll get a clear scope and the reasoning behind each change. Where search or enquiry data is available, we can agree on a baseline and review what changed after launch.</p>
        <p>I work remotely from Pakistan and can scope projects for service businesses in Pakistan, the UK, the US and the UAE.</p>
        <Link className="text-link" href="/portfolio">Explore selected work <span aria-hidden="true">→</span></Link>
      </div></section>
      <CTASection />
    </>
  );
}
