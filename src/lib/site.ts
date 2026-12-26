export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "http://localhost:3000").replace(/\/$/, "");
export const waLink = (number: string, text = "Hello Tan Media, I'd like to talk about a project.") =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
export const NAV = [["Home", "/"], ["About", "/about"], ["Services", "/services"], ["Our Work", "/portfolio"], ["Reviews", "/reviews"], ["Contact", "/contact"]] as const;
export const serviceHref = (s: { slug: string; link?: string }) => s.link?.trim() || `/services/${s.slug}`;
