export const SITE_NAME = "TK Digital";
export const DEFAULT_SITE_URL = "https://tk-seo-agency.vercel.app";
export const SITE_URL = new URL(process.env.SITE_CANONICAL_ORIGIN || DEFAULT_SITE_URL).origin;
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ??
  "8CxGDLedqP_1w_OlYGv5FHi8tqSxHxr6DBuZfY3wzw4";

export const CONTACT_EMAIL = "ktimoor58@gmail.com";
export const LOCATION = "Islamabad, Pakistan";
export const WHATSAPP_PHONE = "923309089380";
export const WHATSAPP_CHAT_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
  "Hi TK Digital, I'd like to discuss SEO or web development for my business.",
)}`;
export const FOUNDER_SITE_URL = "https://timoorkhan.online/";
export const CITY_CENTER_B17_LIVE_URL = "https://rental-building-site.vercel.app/";
export const CASE_STUDY_PATH = "/portfolio/city-center-b17";
export const DEFAULT_META_TITLE = "SEO & Web Development in Islamabad | TK Digital";
export const DEFAULT_META_DESCRIPTION =
  "TK Digital helps service businesses improve Google visibility and turn website visits into enquiries through local SEO, technical audits and fast websites.";
