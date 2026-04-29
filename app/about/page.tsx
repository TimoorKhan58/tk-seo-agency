import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { buildPageMetadata } from "@/lib/seo";
import { LOCATION, SITE_NAME, TRUST_MARKETS } from "@/lib/constants";

export const metadata: Metadata = buildPageMetadata({
  title: `About ${SITE_NAME}`,
  description:
    `Learn about ${SITE_NAME} — a global SEO and web development agency from Islamabad helping businesses rank and grow in USA, UK, UAE, Pakistan, and remotely.`,
  path: "/about",
});

const skills = [
  "SEO",
  "Web Development",
  "Google Ranking",
  "Performance Optimization",
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-primary/10 bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            About
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Built for businesses that want Google to work for them
          </h1>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-xl font-semibold text-primary sm:text-2xl">
                Our story
              </h2>
              <p className="mt-4 text-muted sm:text-lg">
                {SITE_NAME} started with a simple observation: great
                businesses lose to louder competitors when their websites are
                slow, thin, or invisible to search. We set out to pair rigorous
                technical SEO with modern web engineering — so clients get a
                single team accountable for rankings, speed, and conversions.
              </p>
              <p className="mt-4 text-muted sm:text-lg">
                Today we work with founders and marketing leaders across{" "}
                {TRUST_MARKETS} — blending international SEO playbooks with
                pragmatic execution tailored to each market.
              </p>
            </div>
            <div className="rounded-2xl border border-primary/10 bg-surface p-6 shadow-[var(--shadow-soft)]">
              <h2 className="text-xl font-semibold text-primary sm:text-2xl">
                Mission
              </h2>
              <p className="mt-4 text-base font-medium leading-relaxed text-foreground sm:text-lg">
                Helping businesses worldwide grow using SEO and web development.
              </p>
              <p className="mt-4 text-sm text-muted sm:text-base">
                Transparency, measurable milestones, and long-term compounding —
                not vanity metrics.
              </p>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="text-xl font-semibold text-primary sm:text-2xl">
              Core capabilities
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-2xl border border-primary/10 bg-surface px-4 py-4 text-center text-sm font-semibold text-primary shadow-sm"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14 rounded-2xl border border-primary/10 bg-surface p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-primary">
              Location & trust
            </h2>
            <p className="mt-3 text-muted">
              Headquartered in{" "}
              <strong className="text-foreground">{LOCATION}</strong>, we
              operate as a remote-friendly partner for teams anywhere — aligned
              to your time zone and reporting cadence.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Let’s plan your next growth sprint"
        description="Book a discovery call — we’ll align on goals, timelines, and the SEO roadmap that fits."
        primaryLabel="WhatsApp Now"
        secondaryLabel="Contact form"
        secondaryHref="/contact"
      />
    </>
  );
}
