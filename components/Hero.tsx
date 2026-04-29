"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { WHATSAPP_CHAT_URL, TRUST_MARKETS, LOCATION } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface to-background">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
      >
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <motion.p
          className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent sm:text-sm"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          Rank Higher. Grow Faster.
        </motion.p>

        <motion.h1
          className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl lg:text-5xl"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          Rank Your Business on Google – Local & Global SEO Experts
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          We help businesses in Pakistan and worldwide rank higher on Google,
          generate leads, and grow faster with SEO-driven websites.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3.5 text-center text-sm font-semibold text-primary shadow-[var(--shadow-soft)] transition hover:brightness-105"
          >
            Get Free SEO Audit
          </Link>
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center rounded-2xl border border-primary/15 bg-background px-6 py-3.5 text-center text-sm font-semibold text-primary shadow-sm transition hover:border-accent/40 hover:shadow-[var(--shadow-soft)]"
          >
            View Case Studies
          </Link>
        </motion.div>

        <motion.p
          className="mt-8 max-w-2xl text-sm text-muted sm:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          Based in {LOCATION} — Serving clients globally ({TRUST_MARKETS}).
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.3 }}
        >
          {["Google-focused SEO", "Core Web Vitals", "Lead generation"].map(
            (t) => (
              <span
                key={t}
                className="rounded-full border border-primary/10 bg-background px-3 py-1 text-xs font-medium text-muted"
              >
                {t}
              </span>
            )
          )}
        </motion.div>

        <motion.div
          className="mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.35 }}
        >
          <a
            href={WHATSAPP_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Chat on WhatsApp →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
