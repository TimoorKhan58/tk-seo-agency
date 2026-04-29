"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import clsx from "clsx";

export type ServiceItem = {
  title: string;
  description: string;
  href?: string;
  priceNote?: string;
  sectionId?: string;
};

type Props = {
  heading?: string;
  sub?: string;
  services: ServiceItem[];
  variant?: "home" | "page";
  className?: string;
};

export function ServicesGrid({
  heading = "Services that move the needle",
  sub = "Outcome-led SEO and web delivery — structured for clarity and conversions.",
  services,
  variant = "home",
  className,
}: Props) {
  return (
    <section className={clsx("bg-background", className)}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        {(heading || sub) && (
          <div className="mx-auto mb-12 max-w-2xl text-center">
            {heading && (
              <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl">
                {heading}
              </h2>
            )}
            {sub && (
              <p className="mt-3 text-muted sm:text-lg">{sub}</p>
            )}
          </div>
        )}

        <div
          className={clsx(
            "grid gap-6",
            variant === "home"
              ? "md:grid-cols-3"
              : "md:grid-cols-2"
          )}
        >
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              id={s.sectionId}
              className="flex flex-col scroll-mt-28 rounded-2xl border border-primary/10 bg-surface p-6 shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft-hover)]"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <h3 className="text-lg font-semibold text-primary">{s.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
                {s.description}
              </p>
              {s.priceNote && (
                <p className="mt-4 text-sm font-semibold text-accent">
                  {s.priceNote}
                </p>
              )}
              <div className="mt-6">
                <Link
                  href={s.href ?? "/contact"}
                  className="inline-flex rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-background transition hover:brightness-110"
                >
                  Get started
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {variant === "home" && (
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              View all services →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
