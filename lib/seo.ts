import type { Metadata } from "next";
import {
  CONTACT_EMAIL,
  DEFAULT_META_DESCRIPTION,
  DEFAULT_META_TITLE,
  GOOGLE_SITE_VERIFICATION,
  SITE_NAME,
  SITE_URL,
  SOCIAL,
  TWITTER_HANDLE,
  WHATSAPP_PHONE,
} from "./constants";

export type JsonLd = Record<string, unknown>;

const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;

/** Absolute URL of default route OG image (matches app/opengraph-image.tsx). */
export function defaultOpenGraphImageUrl(): string {
  return new URL("/opengraph-image", SITE_URL).toString();
}

function twitterHandleMeta() {
  const id = `@${TWITTER_HANDLE}`;
  return { site: id, creator: id };
}

function openGraphImageFields(title: string) {
  const url = defaultOpenGraphImageUrl();
  return [
    {
      url,
      width: OG_IMAGE_WIDTH,
      height: OG_IMAGE_HEIGHT,
      alt: title,
    },
  ];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
}: {
  title: string;
  description?: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const desc = description ?? DEFAULT_META_DESCRIPTION;
  const images = openGraphImageFields(title);

  return {
    title,
    description: desc,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_US",
      url,
      siteName: SITE_NAME,
      title,
      description: desc,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: images.map((i) => i.url),
      ...twitterHandleMeta(),
    },
  };
}

export function rootMetadata(): Metadata {
  const ogImages = openGraphImageFields(DEFAULT_META_TITLE);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: DEFAULT_META_TITLE,
      template: `%s | ${SITE_NAME}`,
    },
    description: DEFAULT_META_DESCRIPTION,
    keywords: [
      "SEO agency",
      "global SEO",
      "local SEO Islamabad",
      "website developer Pakistan",
      "Google ranking",
      "TK Digital",
    ],
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: SITE_URL,
      siteName: SITE_NAME,
      title: DEFAULT_META_TITLE,
      description: DEFAULT_META_DESCRIPTION,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: DEFAULT_META_TITLE,
      description: DEFAULT_META_DESCRIPTION,
      images: ogImages.map((i) => i.url),
      ...twitterHandleMeta(),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    verification: {
      google: GOOGLE_SITE_VERIFICATION,
    },
  };
}

export function organizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo-mark.png`,
    description: DEFAULT_META_DESCRIPTION,
    email: CONTACT_EMAIL,
    telephone: `+${WHATSAPP_PHONE}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    sameAs: [SOCIAL.twitter, SOCIAL.linkedin],
    areaServed: [
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };
}

export function localBusinessJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}#localbusiness`,
    name: SITE_NAME,
    image: `${SITE_URL}/logo-mark.png`,
    url: SITE_URL,
    telephone: `+${WHATSAPP_PHONE}`,
    email: CONTACT_EMAIL,
    priceRange: "Rs. 3,000 – Rs. 35,000",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressRegion: "Islamabad Capital Territory",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.6844,
      longitude: 73.0479,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "24:00",
    },
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "Country", name: "Pakistan" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };
}

export function websiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: DEFAULT_META_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}#organization` },
    inLanguage: "en",
  };
}

export function breadcrumbJsonLd(
  items: readonly { name: string; path: string }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).toString(),
    })),
  };
}

export function servicesItemListJsonLd(
  services: readonly {
    title: string;
    description: string;
    sectionId?: string;
  }[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((s, i) => {
      const path = s.sectionId ? `/services#${s.sectionId}` : "/services";
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: new URL(path, SITE_URL).toString(),
          provider: { "@id": `${SITE_URL}#organization` },
        },
      };
    }),
  };
}
