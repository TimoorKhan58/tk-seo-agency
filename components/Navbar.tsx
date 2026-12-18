"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { SITE_NAME } from "@/lib/constants";
import { auditPath } from "@/lib/services";

const links = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const disclosure = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    if (disclosure.current) disclosure.current.open = false;
  }

  function navLinks() {
    return links.map(({ href, label }) => (
      <Link prefetch={false} key={href} href={href} onClick={closeMenu}
        aria-current={pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined}>
        {label}
      </Link>
    ));
  }

  return (
    <header className="site-header">
      <div className="shell nav-row">
        <Link prefetch={false} href="/" className="brand" aria-label={`${SITE_NAME} home`} onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true" />{SITE_NAME}
        </Link>
        <nav className="desktop-nav" aria-label="Primary">{navLinks()}</nav>
        <Link prefetch={false} className="button button-small desktop-audit" href={auditPath}>Get a free audit <span aria-hidden="true">→</span></Link>
        <details className="mobile-menu" ref={disclosure}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeMenu();
              disclosure.current?.querySelector("summary")?.focus();
            }
          }}>
          <summary>Menu</summary>
          <nav aria-label="Mobile navigation">
            {navLinks()}
            <Link prefetch={false} className="button button-small" href={auditPath} onClick={closeMenu}>Get a free audit <span aria-hidden="true">→</span></Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
