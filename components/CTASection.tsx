"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { WHATSAPP_CHAT_URL } from "@/lib/constants";

type Props = {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  title,
  description = "Book a free SEO audit and get a clear roadmap to more traffic and leads.",
  primaryLabel = "WhatsApp Now",
  primaryHref = WHATSAPP_CHAT_URL,
  secondaryLabel,
  secondaryHref,
}: Props) {
  const isExternalPrimary = primaryHref.startsWith("http");
  const secondaryIsExternal =
    secondaryHref?.startsWith("http") ?? false;

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          className="rounded-3xl border border-primary/10 bg-gradient-to-br from-primary to-primary/90 px-6 py-12 text-center shadow-[var(--shadow-soft)] sm:px-12 sm:py-16"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="text-2xl font-bold tracking-tight text-background sm:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-background/85 sm:text-base">
              {description}
            </p>
          )}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {isExternalPrimary ? (
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-primary shadow-md transition hover:brightness-105 sm:w-auto"
              >
                {primaryLabel}
              </a>
            ) : (
              <Link
                href={primaryHref}
                className="inline-flex w-full items-center justify-center rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-primary shadow-md transition hover:brightness-105 sm:w-auto"
              >
                {primaryLabel}
              </Link>
            )}
            {secondaryLabel && secondaryHref && (
              secondaryIsExternal ? (
                <a
                  href={secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-2xl border border-background/30 bg-transparent px-6 py-3.5 text-sm font-semibold text-background transition hover:bg-background/10 sm:w-auto"
                >
                  {secondaryLabel}
                </a>
              ) : (
                <Link
                  href={secondaryHref}
                  className="inline-flex w-full items-center justify-center rounded-2xl border border-background/30 bg-transparent px-6 py-3.5 text-sm font-semibold text-background transition hover:bg-background/10 sm:w-auto"
                >
                  {secondaryLabel}
                </Link>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
