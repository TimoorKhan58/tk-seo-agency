/**
 * Prints the sitemap URL to submit in Google Search Console (after setting
 * NEXT_PUBLIC_SITE_URL in production).
 */
const base = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://timoordigital.com"
).replace(/\/$/, "");

console.log(`Sitemap URL (submit in Google Search Console → Sitemaps):\n${base}/sitemap.xml`);
