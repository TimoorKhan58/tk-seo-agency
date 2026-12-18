import type { MetadataRoute } from "next";
import { CASE_STUDY_PATH } from "@/lib/constants";
import { siteUrl } from "@/lib/seo";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", ...services.map(({ slug }) => `/services/${slug}`),
    "/portfolio", CASE_STUDY_PATH, "/about", "/contact", "/resources/local-seo-checklist", "/privacy",
  ];
  return paths.map((path) => ({ url: siteUrl(path) }));
}
