import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { CASE_STUDY_PATH, CITY_CENTER_B17_LIVE_URL } from "@/lib/constants";
import { breadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "City Center B-17 Leasing Website Case Study",
  description: "See how the City Center B-17 leasing website presents rental spaces, location information and WhatsApp viewing enquiries in Islamabad.",
  path: CASE_STUDY_PATH,
});

export default function CityCenterCaseStudy() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" }, { name: "Work", path: "/portfolio" },
        { name: "City Center B-17", path: CASE_STUDY_PATH },
      ])} />
      <section className="shell page-intro">
        <Link href="/portfolio" className="text-link back-link"><span aria-hidden="true">←</span> Selected work</Link>
        <h1>City Center B-17.</h1>
        <p className="lede">A website for prospective tenants comparing shops, flats and offices in C1 Markaz, Islamabad.</p>
        <a className="button" href={CITY_CENTER_B17_LIVE_URL} target="_blank" rel="noopener noreferrer">Visit the live website <span aria-hidden="true">↗</span></a>
      </section>
      <div className="shell case-full">
        <Image src="/city-center.webp" width={1440} height={990}
          sizes="(max-width: 1240px) 92vw, 1160px"
          alt="The City Center B-17 leasing website, with links to shops, flats and offices and a viewing enquiry button" />
      </div>
      <section className="shell section prose">
        <h2>The brief</h2>
        <p>Prospective tenants need to know what kinds of spaces are available, what rent to expect and how to get a current quote or schedule a visit.</p>
        <h2>What we built</h2>
        <ul>
          <li>Dedicated sections for shops, flats and offices, with indicative rents and floor areas.</li>
          <li>Filters for comparing spaces and contextual WhatsApp links for requesting photos and arranging a viewing.</li>
          <li>A location page and renting guide for visitors checking the building address, deposit and viewing process.</li>
        </ul>
        <h2>What you can verify</h2>
        <p>On the live site, open the spaces section, choose a rental type and follow a viewing link. The site identifies which property the visitor is asking about so they can review the message before sending it.</p>
        <Link className="text-link" href="/services/website-development">Explore website development <span aria-hidden="true">↗</span></Link>
      </section>
      <CTASection />
    </>
  );
}
