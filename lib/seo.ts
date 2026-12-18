import type { Metadata } from "next";
import {
  CONTACT_EMAIL,
  DEFAULT_META_DESCRIPTION,
  DEFAULT_META_TITLE,
  GOOGLE_SITE_VERIFICATION,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_PHONE,
} from "./constants";
import type { Service } from "./services";

const organizationId = `${SITE_URL}/#organization`;

export function siteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function buildPageMetadata({
  title,
  description,
  path,
  absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
}): Metadata {
  const fullTitle = absolute ? title : `${title} | ${SITE_NAME}`;
  const image = { url: siteUrl("/opengraph-image"), width: 1200, height: 630, alt: "TK Digital" };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: siteUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_PK",
      url: siteUrl(path),
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

export function rootMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: DEFAULT_META_TITLE, template: `%s | ${SITE_NAME}` },
    description: DEFAULT_META_DESCRIPTION,
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
    verification: { google: GOOGLE_SITE_VERIFICATION },
  };
}

export const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId,
    name: SITE_NAME,
    url: siteUrl("/"),
    logo: siteUrl("/apple-icon"),
    description: DEFAULT_META_DESCRIPTION,
    email: CONTACT_EMAIL,
    telephone: `+${WHATSAPP_PHONE}`,
    address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: siteUrl("/"),
    publisher: { "@id": organizationId },
    inLanguage: "en",
  },
];

export function breadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: siteUrl(item.path),
    })),
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    url: siteUrl(`/services/${service.slug}`),
    description: service.description,
    provider: { "@id": organizationId, name: SITE_NAME, url: siteUrl("/") },
  };
}
