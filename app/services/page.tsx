import type { Metadata } from "next";
import Link from "next/link";
import { ServicesGrid, type ServiceItem } from "@/components/ServicesGrid";
import { CTASection } from "@/components/CTASection";
import { SITE_NAME } from "@/lib/constants";
import {
  breadcrumbJsonLd,
  buildPageMetadata,
  servicesItemListJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "SEO & Web Development Services",
  description:
    `Global SEO strategy, local maps SEO, website design & development, and SEO audits — ${SITE_NAME}, Islamabad. Transparent packages from Rs. 3,000 to Rs. 35,000.`,
  path: "/services",
  keywords: [
    "local SEO Pakistan",
    "global SEO services",
    "website development Islamabad",
    "SEO audit",
  ],
});

const services: ServiceItem[] = [
  {
    sectionId: "global",
    title: "Global SEO Strategy",
    description:
      "Win competitive keywords internationally with entity-driven topical authority, multilingual-ready structure, and content systems built for sustainable rankings.",
    priceNote: "Investment: Rs. 3,000 – Rs. 35,000",
    href: "/contact",
  },
  {
    sectionId: "local",
    title: "Local SEO (Google Maps Ranking)",
    description:
      "Maps visibility, review velocity, localized landing pages, and Google Business Profile optimization so nearby buyers find you first.",
    priceNote: "Investment: Rs. 3,000 – Rs. 35,000",
    href: "/contact",
  },
  {
    sectionId: "web",
    title: "Website Design & Development",
    description:
      "Premium UX, Core Web Vitals-first builds, and conversion paths engineered for SEO — not bolted on after launch.",
    priceNote: "Investment: Rs. 3,000 – Rs. 35,000",
    href: "/contact",
  },
  {
    sectionId: "audit",
    title: "SEO Audit & Consulting",
    description:
      "A prioritized action plan covering technical health, content gaps, backlinks, and competitor benchmarking — clear, no-fluff next steps.",
    priceNote: "Investment: Rs. 3,000 – Rs. 35,000",
    href: "/contact",
  },
];

const servicesPageJsonLd = [
  breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]),
  servicesItemListJsonLd(services),
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesPageJsonLd),
        }}
      />
      <section className="border-b border-primary/10 bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            SEO and web solutions built for growth
          </h1>
          <p className="mt-5 max-w-2xl text-muted sm:text-lg">
            From Islamabad to global markets — we combine technical SEO, speed,
            and persuasive UX to bring you qualified demand.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-background transition hover:brightness-110"
            >
              Start your project
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex rounded-2xl border border-primary/15 bg-background px-5 py-3 text-sm font-semibold text-primary transition hover:border-accent/40"
            >
              See results
            </Link>
          </div>
        </div>
      </section>

      <h2 className="sr-only">Service catalog</h2>
      <ServicesGrid
        heading=""
        sub=""
        services={services}
        variant="page"
      />

      <CTASection
        title="Need a tailored roadmap?"
        description="Tell us your market — local, national, or global — and we’ll recommend the fastest path to traction."
        primaryLabel="WhatsApp Now"
        secondaryLabel="Email us"
        secondaryHref="/contact"
      />
    </>
  );
}
