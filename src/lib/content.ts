import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import defaults from "@/content/defaults.json";
import type { Content } from "@/content/types";

export const sanityEnv = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
};

const QUERY = `{
  "settings": *[_id=="settings"][0],
  "services": *[_type=="service"]|order(order asc){..., "slug": slug.current},
  "projects": *[_type=="project"]|order(order asc){..., "slug": slug.current},
  "reviews": *[_type=="review"]|order(order asc){..., "id": _id},
  "faqs": *[_type=="faq"]|order(order asc),
  "works": *[_type=="work"]|order(order asc){..., "id": _id},
  "videos": *[_type=="video"]|order(order asc){..., "id": _id, "src": coalesce(file.asset->url, src)},
  "liveSites": *[_type=="liveSite"]|order(order asc)
}`;

/** Content comes from Sanity when configured; otherwise from defaults.json. */
export async function getContent(): Promise<Content> {
  const base = defaults as unknown as Content;
  if (!sanityEnv.projectId) return base;
  try {
    const client = createClient({ ...sanityEnv, apiVersion: "2026-01-01", useCdn: false, perspective: "published" });
    const d = await client.fetch(QUERY, {}, { next: { tags: ["content"], revalidate: 3600 } });
    const builder = createImageUrlBuilder(sanityEnv);
    const url = (img: any) => (img?.asset ? builder.image(img).auto("format").width(1600).fit("max").url() : "");
    const list = (v: unknown) => (Array.isArray(v) ? v : []);
    if (!d.settings) return base; // not seeded yet
    return {
      settings: { ...base.settings, ...clean(d.settings), portrait: url(d.settings.portrait) || base.settings.portrait, aboutPhoto: url(d.settings.aboutPhoto) || base.settings.aboutPhoto },
      services: list(d.services).map((s: any) => ({ ...s, image: url(s.image), signs: list(s.signs), offers: list(s.offers), steps: list(s.steps), questions: list(s.questions), check: list(s.check), receives: list(s.receives), tech: list(s.tech), projects: list(s.projects) })),
      projects: list(d.projects).map((p: any) => ({
        ...p, image: url(p.image), gallery: list(p.gallery).map(url).filter(Boolean),
        categories: list(p.categories), tech: list(p.tech), flow: list(p.flow), features: list(p.features),
      })),
      reviews: list(d.reviews).map((r: any) => ({ ...r, image: url(r.image) })),
      faqs: list(d.faqs),
      works: list(d.works).map((w: any) => ({ ...w, image: url(w.image), services: list(w.services) })),
      videos: list(d.videos).map((v: any) => ({ ...v, poster: url(v.poster), services: list(v.services) })),
      liveSites: list(d.liveSites),
    };
  } catch (e) {
    console.error("Sanity fetch failed, using built-in content", e);
    return base;
  }
}
const clean = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== null && v !== undefined));
