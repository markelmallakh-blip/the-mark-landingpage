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

/** Pixel size of a JPEG, read from its frame header (no dependencies). */
function jpegSize(path) {
  const b = readFileSync(path);
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const marker = b[i + 1];
    // SOF0–SOF15, except DHT (C4), JPG (C8) and DAC (CC), carry the size.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error(`No size found in ${path}`);
}
const slugs = readdirSync(root).filter((d) => existsSync(join(root, d, "notes.json")));
slugs.sort((a, b) => {
  const ia = ORDER.indexOf(a), ib = ORDER.indexOf(b);
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
});

const work = slugs.map((slug) => {
  const n = JSON.parse(readFileSync(join(root, slug, "notes.json"), "utf8"));
  // Real pixel sizes, so every mockup takes the exact shape of its screenshot.
  const shot = (a) => ({
    src: `/work/${slug}/${a.file}`,
    alt: a.alt,
    label: a.page,
    ...jpegSize(join(root, slug, a.file)),
  });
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
