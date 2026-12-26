import { defineArrayMember, defineField, defineType } from "sanity";

const text = (name: string, title: string, rows?: number) => defineField({ name, title, type: rows ? "text" : "string", ...(rows ? { rows } : {}) });
const list = (name: string, title: string) => defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string" })] });
const objects = (name: string, title: string, fields: string[]) => defineField({ name, title, type: "array", of: [defineArrayMember({ type: "object", fields: fields.map((f) => defineField({ name: f, type: "string" })) })] });
const order = defineField({ name: "order", title: "Display order", type: "number" });
const slug = (source: string) => defineField({ name: "slug", type: "slug", options: { source }, validation: (r) => r.required() });
const image = (name: string, title: string) => defineField({ name, title, type: "image", options: { hotspot: true } });

export const schemaTypes = [
  defineType({ name: "settings", title: "Site settings", type: "document", fields: [
    text("brand", "Brand name"), text("founder", "Founder"), text("alias", "Known as"), text("title", "Identity line"),
    text("heroHeadline", "Home headline", 2), text("heroText", "Home supporting text", 3), text("footerText", "Footer description", 2),
    text("email", "Public email"), text("whatsapp", "WhatsApp number (digits with country code)"),
    text("calendarUrl", "Booking calendar URL"), text("formUrl", "GoHighLevel form URL"),
    text("linkedin", "LinkedIn"), text("upwork", "Upwork"), text("instagram", "Instagram"), text("x", "X"),
    defineField({ name: "showPlaceholders", title: "Show portfolio placeholders", type: "boolean" }),
    image("portrait", "Founder photo"), image("aboutPhoto", "Second photo (About page)"), list("technologies", "Technologies"),
  ] }),
  defineType({ name: "service", title: "Service", type: "document", fields: [
    text("name", "Name"), slug("name"),
    defineField({ name: "pillar", type: "string", options: { list: ["Build", "Automate", "Create and Grow"] } }),
    defineField({ name: "lead", title: "Lead service", type: "boolean" }),
    text("description", "Description", 3), text("problem", "The problem", 2), text("solution", "The solution", 3), text("outcome", "Expected outcome", 3),
    objects("check", "Quick check questions", ["question", "fix"]),
    text("short", "Short menu name"), text("tagline", "One-line promise"), text("need", "Visitor's words (e.g. I need a website)"), text("icon", "Icon name"),
    image("image", "Picture (replaces the illustration)"),
    text("link", "Specialised page link (optional, used by the menu)"),
    list("signs", "Signs a visitor needs this"),
    objects("offers", "What we can do", ["icon", "title", "text"]),
    objects("steps", "How it works", ["title", "text"]),
    objects("questions", "Common questions", ["question", "answer"]), list("receives", "What the client receives"), list("tech", "Technologies"),
    list("projects", "Related project slugs"), text("enquiry", "Enquiry option name"),
    defineField({ name: "visual", type: "string", options: { list: ["website", "automation", "assistant", "pipeline", "store", "journey", "video", "care", "search", "copy"] } }),
    order,
  ] }),
  defineType({ name: "project", title: "Case study", type: "document", fields: [
    text("title", "Title"), slug("title"), text("label", "Short label"),
    list("categories", "Filter categories"), text("summary", "Overview", 4),
    image("image", "Main image"),
    defineField({ name: "gallery", title: "More screenshots", type: "array", of: [defineArrayMember({ type: "image" })] }),
    list("tech", "Technologies"), list("flow", "System flow (one step per line)"), list("features", "Key features"),
    text("challenge", "Business challenge", 4), text("solution", "Solution", 4), text("implementation", "Implementation", 4),
    text("results", "Results (verified only)", 3),
    defineField({ name: "featured", type: "boolean" }), order,
  ] }),
  defineType({ name: "review", title: "Testimonial", type: "document", preview: { select: { title: "name", subtitle: "quote" } }, fields: [
    text("name", "Client name or job title"), text("company", "Company"), text("quote", "Feedback (exact words)", 5),
    text("badge", "Result label"), text("platform", "Platform (e.g. Upwork)"), text("period", "Date"), image("image", "Screenshot"), order,
  ] }),
  defineType({ name: "work", title: "Portfolio image", type: "document", fields: [
    text("title", "Title"), defineField({ name: "category", type: "string", options: { list: ["Websites", "Funnels", "Email and SMS", "CRM workflows", "Automation"] } }),
    image("image", "Screenshot (add your watermark before uploading)"), list("services", "Show on these services (slugs)"), order,
  ] }),
  defineType({ name: "video", title: "Video", type: "document", fields: [
    text("title", "Title"), defineField({ name: "file", title: "Video file", type: "file", options: { accept: "video/*" } }),
    text("src", "Or a YouTube / Vimeo link"), image("poster", "Cover picture"), list("services", "Show on these services (slugs)"), order,
  ] }),
  defineType({ name: "liveSite", title: "Live website link", type: "document", fields: [text("name", "Name"), text("note", "What it is"), text("url", "Address"), order] }),
  defineType({ name: "faq", title: "FAQ", type: "document", preview: { select: { title: "question" } }, fields: [
    text("question", "Question"), text("answer", "Answer", 4), order,
  ] }),
];
