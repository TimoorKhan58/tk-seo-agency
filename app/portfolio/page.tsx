import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { buildPageMetadata } from "@/lib/seo";
import { CITY_CENTER_B17_LIVE_URL, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio & Case Studies",
  description:
    `Featured SEO and performance work including City Center B-17 — rankings, indexing speed, and Core Web Vitals outcomes from ${SITE_NAME}.`,
  path: "/portfolio",
  keywords: ["SEO case study", "Islamabad SEO", "web performance"],
});

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-primary/10 bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Portfolio
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Case studies with measurable outcomes
          </h1>
          <p className="mt-5 max-w-2xl text-muted sm:text-lg">
            We lead with technical clarity, content relevance, and speed — so
            rankings and conversions move in the same direction.
          </p>
        </div>
      </section>

      <article className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {["SEO", "Website", "Performance", "Ranking"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-primary/10 bg-surface px-3 py-1 text-xs font-semibold text-muted"
              >
                {t}
              </span>
            ))}
          </div>

          <h2 className="mt-8 text-2xl font-bold text-primary sm:text-3xl">
            Featured project: City Center B-17
          </h2>
          <p className="mt-4 max-w-3xl text-muted sm:text-lg">
            A commercial hub in Islamabad — full technical SEO cleanup,
            structured data, page experience improvements, and localized
            relevance to earn visibility fast on Google. See{" "}
            <Link
              href="/services"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              SEO and web services
            </Link>{" "}
            for how we replicate this playbook.
          </p>

          <div className="relative mt-10 aspect-[21/9] overflow-hidden rounded-2xl border border-primary/10 bg-surface shadow-[var(--shadow-soft)]">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
              alt="City skyline illustrating commercial development for City Center B-17 case study"
              fill
              className="object-cover"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority
            />
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-primary/10 bg-surface p-6 shadow-[var(--shadow-soft)]">
              <h3 className="text-lg font-semibold text-primary">
                Before / after — SEO
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted sm:text-base">
                <li>
                  <span className="font-semibold text-foreground">Before:</span>{" "}
                  thin metadata, crawl inefficiencies, and inconsistent internal
                  linking limiting discovery.
                </li>
                <li>
                  <span className="font-semibold text-foreground">After:</span>{" "}
                  consolidated site architecture, entity-focused headings,
                  schema, and topical clusters —{" "}
                  <strong className="text-primary">SEO score 100/100</strong>.
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-primary/10 bg-surface p-6 shadow-[var(--shadow-soft)]">
              <h3 className="text-lg font-semibold text-primary">
                Google ranking improvement
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Target commercial and geo-modified queries moved toward{" "}
                <strong className="text-primary">page one visibility</strong>{" "}
                with sustained impressions growth — supported by GBP alignment
                and locally relevant landing content.
              </p>
              <p className="mt-3 text-sm font-semibold text-accent">
                Indexed in 7 days after technical fixes and sitemap hygiene.
              </p>
            </div>
            <div className="rounded-2xl border border-primary/10 bg-surface p-6 shadow-[var(--shadow-soft)] lg:col-span-2">
              <h3 className="text-lg font-semibold text-primary">
                Speed optimization results
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-background p-4">
                  <p className="text-xs font-medium text-muted">
                    Lighthouse performance
                  </p>
                  <p className="mt-1 text-2xl font-bold text-primary">99/100</p>
                </div>
                <div className="rounded-xl bg-background p-4">
                  <p className="text-xs font-medium text-muted">
                    Core Web Vitals
                  </p>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    LCP, CLS, INP tuned for real users
                  </p>
                </div>
                <div className="rounded-xl bg-background p-4">
                  <p className="text-xs font-medium text-muted">JavaScript</p>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    Lean hydration, image discipline, font strategy
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={CITY_CENTER_B17_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-2xl bg-accent px-6 py-3.5 text-center text-sm font-semibold text-primary transition hover:brightness-105"
            >
              Live demo
            </a>
            <Link
              href="/contact"
              className="inline-flex flex-1 items-center justify-center rounded-2xl border border-primary/15 bg-surface px-6 py-3.5 text-center text-sm font-semibold text-primary transition hover:border-accent/40"
            >
              Start a similar build
            </Link>
          </div>
        </div>
      </article>

      <CTASection
        title="Want proof like this for your brand?"
        description="Share your URL — we’ll benchmark technical SEO, content, and speed in a concise audit."
        primaryLabel="WhatsApp Now"
      />
    </>
  );
}
