import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

const path = "/resources/local-seo-checklist";

export const metadata = buildPageMetadata({
  title: "Local SEO Checklist for Service Businesses",
  description: "A practical local SEO checklist for service businesses. Review your service pages, Google Business Profile, mobile enquiry flow and Search Console baseline.",
  path,
});

const checks = [
  ["Run a real customer search", "Search for one of your main services plus your city from a device in your service area. Record what kinds of pages show up, the questions they answer and whether a map appears. Search results can vary by location, device and time."],
  ["Check which URL Google can use", "Open your most important service page and check that it loads, has a title about the service and is linked from another public page. In Search Console, inspect the URL and compare your declared canonical with Google’s selected canonical when that information is available."],
  ["Review business details and areas served", "If you’re eligible for a Google Business Profile, check your business name, category, hours and contact information. Use a genuine service area. On the website, explain where you work and what customers can reasonably expect in each area."],
  ["Put buying information on the service page", "State what is included, who the service is for, the areas you cover and how pricing or booking works. Add examples and answers that relate to that particular service."],
  ["Try to enquire on a phone", "Open the page on mobile and follow the enquiry link. Check that buttons are easy to reach, forms explain errors and phone numbers or WhatsApp links go to the right place."],
  ["Record a baseline", "Save the last 28 days of Search Console clicks and impressions for the page. Record calls and enquiries separately if you can. After changes are crawled, compare a similar date range and account for holidays or other changes in demand."],
];

export default function LocalSeoChecklist() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Local SEO checklist", path }])} />
      <article className="shell page-intro prose">
        <h1>A local SEO checklist for service businesses.</h1>
        <p className="lede">Pick one important service page and work through these checks. Start with the page you most want potential customers to land on.</p>
        <div className="checklist">
          {checks.map(([title, description]) => <section key={title}><h2>{title}</h2><p>{description}</p></section>)}
        </div>
        <p>For details on Google’s tooling, see the <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide">SEO Starter Guide</a> and <a href="https://support.google.com/business/answer/3038177">Business Profile eligibility guidelines</a>.</p>
        <Link className="text-link" href="/services/local-seo">Explore local SEO support <span aria-hidden="true">↗</span></Link>
      </article>
      <CTASection />
    </>
  );
}
