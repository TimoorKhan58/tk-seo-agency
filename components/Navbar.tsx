"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { SITE_NAME, WHATSAPP_CHAT_URL } from "@/lib/constants";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "sticky top-0 z-40 w-full border-b border-transparent transition-[background,box-shadow,border-color] duration-300",
        scrolled || open
          ? "border-primary/10 bg-background/80 shadow-[var(--shadow-soft)] backdrop-blur-md"
          : "bg-background/60 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-primary"
          aria-label={`${SITE_NAME} home`}
        >
          <Image
            src="/logo-mark.png"
            alt=""
            width={160}
            height={160}
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
            priority
          />
          <span className="text-lg font-semibold tracking-tight">{SITE_NAME}</span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-surface hover:text-primary",
                pathname === href
                  ? "text-primary"
                  : "text-muted hover:text-foreground"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/contact"
            className="rounded-xl border border-primary/15 bg-surface px-4 py-2 text-sm font-semibold text-primary shadow-sm transition hover:border-accent/40 hover:shadow-[var(--shadow-soft)]"
          >
            Get Free SEO Audit
          </Link>
          <a
            href={WHATSAPP_CHAT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-primary shadow-[var(--shadow-soft)] transition hover:brightness-105"
          >
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-xl border border-primary/10 bg-surface p-2.5 text-primary md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={clsx(
          "border-t border-primary/10 bg-background md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={clsx(
                "rounded-xl px-3 py-3 text-sm font-medium",
                pathname === href
                  ? "bg-surface text-primary"
                  : "text-muted"
              )}
            >
              {label}
            </Link>
          ))}
          <div className="mt-2 flex flex-col gap-2 border-t border-primary/10 pt-3">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="rounded-xl border border-primary/15 bg-surface py-3 text-center text-sm font-semibold text-primary"
            >
              Get Free SEO Audit
            </Link>
            <a
              href={WHATSAPP_CHAT_URL}
              onClick={() => setOpen(false)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-accent py-3 text-center text-sm font-semibold text-primary"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
