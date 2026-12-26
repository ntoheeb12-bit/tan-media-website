// Writes sanity-seed.ndjson from the built-in content, including images.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const c = JSON.parse(readFileSync("src/content/defaults.json", "utf8"));
const img = (p) => (p ? { _type: "image", _sanityAsset: `image@${pathToFileURL(resolve("public" + p))}` } : undefined);
const docs = [{ _id: "settings", _type: "settings", ...c.settings, portrait: img(c.settings.portrait), aboutPhoto: img(c.settings.aboutPhoto) }];
const keyed = (a = []) => a.map((x, i) => ({ _key: `k${i}`, ...x }));
for (const s of c.services) docs.push({ ...s, image: img(s.image), offers: keyed(s.offers), steps: keyed(s.steps), questions: keyed(s.questions), check: keyed(s.check), _id: `service-${s.slug}`, _type: "service", slug: { _type: "slug", current: s.slug } });
for (const p of c.projects) docs.push({ ...p, _id: `project-${p.slug}`, _type: "project", slug: { _type: "slug", current: p.slug }, image: img(p.image), gallery: [] });
for (const { id, ...r } of c.reviews) docs.push({ ...r, _id: `review-${id}`, _type: "review", image: img(r.image) });
c.faqs.forEach((f, i) => docs.push({ ...f, _id: `faq-${i + 1}`, _type: "faq" }));
for (const { id, ...w } of c.works) docs.push({ ...w, _id: `work-${id}`, _type: "work", image: img(w.image) });
for (const { id, src, poster, ...v } of c.videos) docs.push({ ...v, _id: `video-${id}`, _type: "video", file: { _type: "file", _sanityAsset: `file@${pathToFileURL(resolve("public" + src))}` }, poster: img(poster) });
c.liveSites.forEach((l, i) => docs.push({ ...l, _id: `live-${i + 1}`, _type: "liveSite" }));
writeFileSync("sanity-seed.ndjson", docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
console.log(`Wrote ${docs.length} documents to sanity-seed.ndjson`);
