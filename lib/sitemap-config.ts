/**
 * Stable lastModified dates for sitemap entries — update when a route’s content
 * meaningfully changes (better crawl signals than “now” on every build).
 */
export const SITEMAP_ROUTE_META: Record<
  string,
  { lastModified: string; changeFrequency: "weekly" | "monthly"; priority: number }
> = {
  "": {
    lastModified: "2026-04-01",
    changeFrequency: "weekly",
    priority: 1,
  },
  "/services": {
    lastModified: "2026-04-01",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  "/portfolio": {
    lastModified: "2026-04-01",
    changeFrequency: "monthly",
    priority: 0.85,
  },
  "/about": {
    lastModified: "2026-04-01",
    changeFrequency: "monthly",
    priority: 0.8,
  },
  "/contact": {
    lastModified: "2026-04-01",
    changeFrequency: "monthly",
    priority: 0.85,
  },
};
