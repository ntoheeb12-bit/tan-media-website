import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, services } = await getContent();
  return ["", "/about", "/services", "/portfolio", "/reviews", "/contact", "/start", "/privacy", "/terms", ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/portfolio/${p.slug}`)].map((p) => ({ url: SITE_URL + p }));
}
