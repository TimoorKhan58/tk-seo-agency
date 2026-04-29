import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { SITEMAP_ROUTE_META } from "@/lib/sitemap-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/portfolio", "/about", "/contact"];

  return routes.map((path) => {
    const key = path || "";
    const meta = SITEMAP_ROUTE_META[key];
    if (!meta) {
      throw new Error(`Missing sitemap meta for route: "${path || "/"}"`);
    }
    return {
      url: new URL(path || "/", SITE_URL).toString(),
      lastModified: new Date(meta.lastModified),
      changeFrequency: meta.changeFrequency,
      priority: meta.priority,
    };
  });
}
