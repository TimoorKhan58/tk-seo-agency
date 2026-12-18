const origin = new URL(
  process.env.SITE_CANONICAL_ORIGIN || "https://tk-seo-agency.vercel.app",
).origin;
console.log(new URL("/sitemap.xml", origin).href);
