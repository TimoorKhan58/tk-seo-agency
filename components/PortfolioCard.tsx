"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Props = {
  title: string;
  excerpt: string;
  imageSrc: string;
  imageAlt: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  href?: string;
  demoUrl?: string;
  featured?: boolean;
};

export function PortfolioCard({
  title,
  excerpt,
  imageSrc,
  imageAlt,
  tags,
  metrics,
  href = "/portfolio",
  demoUrl,
  featured,
}: Props) {
  return (
    <motion.article
      className="group overflow-hidden rounded-2xl border border-primary/10 bg-background shadow-[var(--shadow-soft)] transition hover:shadow-[var(--shadow-soft-hover)]"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
          loading="lazy"
        />
        {featured && (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
            Featured
          </span>
        )}
      </div>
      <div className="p-6">
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-muted"
            >
              {t}
            </span>
          ))}
        </div>
        <h3 className="mt-4 text-xl font-semibold text-primary">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          {excerpt}
        </p>
        {metrics && metrics.length > 0 && (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {metrics.map((m) => (
              <li
                key={m.label}
                className="rounded-xl border border-primary/10 bg-surface px-3 py-2"
              >
                <p className="text-xs font-medium text-muted">{m.label}</p>
                <p className="text-sm font-semibold text-primary">{m.value}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 flex flex-col gap-2 sm:flex-row">
          <Link
            href={href}
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-center text-sm font-semibold text-background transition hover:brightness-110"
          >
            View case study
          </Link>
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-xl border border-primary/15 bg-surface px-4 py-2.5 text-center text-sm font-semibold text-primary transition hover:border-accent/40"
            >
              Live demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
