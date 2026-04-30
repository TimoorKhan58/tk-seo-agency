export const SITE_NAME = "TK Digital";
export const SITE_TAGLINE = "Rank Higher. Grow Faster.";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://timoordigital.com";

/** Google Search Console — HTML tag verification (`metadata.verification.google` in root layout). */
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
  "8CxGDLedqP_1w_OlYGv5FHi8tqSxHxr6DBuZfY3wzw4";

/** Update with your business WhatsApp (digits only, country code, no +) */
export const WHATSAPP_PHONE = "923309089380";

export const CONTACT_EMAIL = "ktimoor58@gmail.com";
export const LOCATION = "Islamabad, Pakistan";
export const WORKING_HOURS = "Available 24/7";

export const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
  `Hi ${SITE_NAME} — I'd like to discuss SEO / web development for my business.`,
)}`;

export const DEFAULT_META_TITLE =
  `Global SEO Expert & Website Developer | ${SITE_NAME}`;

export const DEFAULT_META_DESCRIPTION =
  `${SITE_NAME} is a global SEO and web development agency helping businesses rank on Google, generate leads, and grow online. Based in Islamabad, serving USA, UK, UAE & Pakistan.`;

/** Homepage meta description (unique vs inner pages; CTA-focused). */
export const HOME_META_DESCRIPTION =
  `Rank higher on Google with ${SITE_NAME} — global SEO, local maps SEO, and fast websites. Free SEO audit. Islamabad HQ · USA, UK, UAE & Pakistan clients.`;

/** Twitter handle for metadata (no @). Override with NEXT_PUBLIC_TWITTER_HANDLE. */
export const TWITTER_HANDLE =
  process.env.NEXT_PUBLIC_TWITTER_HANDLE?.replace(/^@/, "") ?? "timoordigital";

export const SOCIAL = {
  twitter: "https://twitter.com/timoordigital",
  linkedin: "https://www.linkedin.com/company/timoordigital",
} as const;

export const TRUST_MARKETS =
  "USA, UK, UAE & remote businesses";

/** City Center B-17 case study — public live site */
export const CITY_CENTER_B17_LIVE_URL =
  "https://rental-building-site.vercel.app";
