/**
 * Collects public/work/<slug>/notes.json into lib/work.json.
 * Run after adding or editing a project:  node scripts/build-work.mjs
 * Order follows ORDER below; anything not listed goes last.
 */
import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ORDER = [
  "oscar-pet-shop", "anoush-dahabiya", "the-training-hub", "imkan-media",
  "sunbeam", "zainac", "bosayla", "zilal", "asadtech", "fouad-nassar",
  "animarise",
];

const root = "public/work";
const slugs = readdirSync(root).filter((d) => existsSync(join(root, d, "notes.json")));
slugs.sort((a, b) => {
  const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});

const work = slugs.map((slug) => {
  const n = JSON.parse(readFileSync(join(root, slug, "notes.json"), "utf8"));
  const shot = (a) => ({ src: `/work/${slug}/${a.file}`, alt: a.alt, label: a.page });
  const by = (k) => (n.assets ?? []).filter((a) => a.kind === k);
  const fulls = by("full");
  const home = fulls.find((a) => a.file === "home-full.jpg") ?? fulls[0];
  return {
    slug,
    name: n.name,
    tagline: n.tagline,
    industry: n.industry,
    location: n.location ?? "",
    platform: n.platform,
    services: n.services ?? [],
    language: n.language ?? "",
    brand: n.brand,
    url: n.url ?? "",
    overview: n.overview,
    challenge: n.challenge,
    approach: n.approach,
    visual: n.visual,
    highlights: n.highlights ?? [],
    cover: shot(by("cover")[0]),
    full: home ? shot(home) : null,
    pages: by("desktop").map(shot),
    fulls: fulls.filter((a) => a !== home).map(shot),
    mobile: by("mobile").map(shot),
  };
});

writeFileSync("lib/work.json", JSON.stringify(work, null, 2) + "\n");
console.log(`lib/work.json: ${work.length} projects — ${work.map((w) => w.slug).join(", ")}`);
