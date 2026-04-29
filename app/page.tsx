import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { StatsBar } from "@/components/StatsBar";
import { ServicesGrid } from "@/components/ServicesGrid";
import { PortfolioCard } from "@/components/PortfolioCard";
import { CTASection } from "@/components/CTASection";
import { buildPageMetadata } from "@/lib/seo";
import {
  CITY_CENTER_B17_LIVE_URL,
  DEFAULT_META_TITLE,
  HOME_META_DESCRIPTION,
} from "@/lib/constants";

export const metadata: Metadata = buildPageMetadata({
  title: DEFAULT_META_TITLE,
  description: HOME_META_DESCRIPTION,
  path: "/",
});

const homeServices = [
  {
    title: "Local SEO Optimization",
    description:
      "Dominate local search with maps visibility, citations, and on-page signals tuned for your city and service areas.",
    href: "/services#local",
  },
  {
    title: "Website Development",
    description:
      "Fast, SEO-ready sites that turn traffic into qualified leads — clean structure, schema, and conversion paths built-in.",
    href: "/services#web",
  },
  {
    title: "Google Business Profile Optimization",
    description:
      "Optimize your GBP for relevance, proximity, and prominence so you show up when buyers search nearby.",
    href: "/services#local",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesGrid
        heading="Services preview"
        sub="Three pillars we use to grow visibility and revenue — local, web, and Google Business."
        services={homeServices}
        variant="home"
      />

      <section className="bg-surface" aria-labelledby="portfolio-heading">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2
              id="portfolio-heading"
              className="text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              Portfolio preview
            </h2>
            <p className="mt-3 text-muted sm:text-lg">
              Proof-first delivery: rankings, technical SEO, and speed — with a
              featured case study you can explore.
            </p>
          </div>
          <div className="max-w-xl">
            <PortfolioCard
              featured
              title="City Center B-17"
              excerpt="Commercial destination in Islamabad: technical SEO, performance tuning, and local relevance to reach page one fast."
              imageSrc="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
              imageAlt="Modern city buildings representing commercial property development"
              tags={["SEO", "Website", "Performance", "Ranking"]}
              metrics={[
                { label: "SEO score", value: "100/100" },
                { label: "Indexed", value: "In 7 days" },
                { label: "Performance", value: "99/100" },
                { label: "Ranking goal", value: "Google Page 1" },
              ]}
              href="/portfolio"
              demoUrl={CITY_CENTER_B17_LIVE_URL}
            />
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Grow Your Business Online?"
        description="Start with a free SEO audit — we’ll pinpoint quick wins and a 90-day growth plan."
        primaryLabel="WhatsApp Now"
      />

      <section className="border-t border-primary/10 bg-background py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-muted">
            Trusted approach: transparent reporting, measurable rankings, and
            speed as a default — not an upsell.
          </p>
        </div>
      </section>
    </>
  );
}
