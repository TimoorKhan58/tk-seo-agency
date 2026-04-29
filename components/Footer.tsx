import Link from "next/link";
import Image from "next/image";
import {
  CONTACT_EMAIL,
  LOCATION,
  SITE_NAME,
  WHATSAPP_CHAT_URL,
  WORKING_HOURS,
} from "@/lib/constants";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-primary/10 bg-primary text-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/logo-mark.png"
                alt=""
                width={160}
                height={160}
                className="h-9 w-9 object-contain"
              />
              <span className="text-lg font-semibold">{SITE_NAME}</span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-background/80">
              Global SEO and web development studio based in Islamabad. We help
              brands rank, convert, and scale with performance-first delivery.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["USA", "UK", "UAE", "Pakistan", "Remote"].map((r) => (
                <span
                  key={r}
                  className="rounded-full border border-background/20 px-3 py-1 text-xs font-medium text-background/90"
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold text-accent">Navigate</p>
            <ul className="mt-4 space-y-2 text-sm text-background/85">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition hover:text-accent hover:underline hover:underline-offset-4"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-accent">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-background/85">
              <li>{LOCATION}</li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="transition hover:text-accent hover:underline hover:underline-offset-4"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-accent hover:underline hover:underline-offset-4"
                >
                  WhatsApp
                </a>
              </li>
              <li className="text-background/70">Hours: {WORKING_HOURS}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-background/15 pt-8 text-xs text-background/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_NAME}. All rights reserved.
          </p>
          <p className="text-background/55">
            SEO • Web development • Performance optimization
          </p>
        </div>
      </div>
    </footer>
  );
}
