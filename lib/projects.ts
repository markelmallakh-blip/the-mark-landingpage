/**
 * PROJECT DATA SOURCE
 * ------------------------------------------------------------------
 * Cards and case-study overlays are both generated from this array —
 * nothing about a project is hardcoded in JSX.
 *
 * Every entry below is an intentionally EMPTY SLOT. No client names,
 * industries, metrics or imagery have been invented. To publish a real
 * project: set `isPlaceholder: false`, fill the copy, and point each
 * asset at a file in /public/work/<slug>/.
 *
 * Asset without `src`  -> renders a generated placeholder composition.
 * Asset with    `src`  -> renders an optimised next/image.
 */

export type Asset = {
  /** Path under /public. Omit to render a generated placeholder. */
  src?: string;
  alt: string;
  caption?: string;
  /** Layout hint inside galleries. */
  span?: "full" | "half";
  ratio?: "16/10" | "4/3" | "1/1" | "3/4" | "9/16";
};

export type Project = {
  slug: string;
  /** Slot label. Replace with the real project name. */
  name: string;
  isPlaceholder: boolean;
  year: string;
  industry: string;
  platform: string;
  services: string[];
  /** Drives accents inside the card + overlay. */
  accent: "mark" | "pink" | "teal" | "ink";
  /** Editorial size in the work grid. */
  size: "hero" | "wide" | "tall" | "standard";
  thumb: Asset;
  hero: Asset;
  overview: string;
  challenge: string;
  ux: { intro: string; assets: Asset[] };
  ui: { intro: string; assets: Asset[] };
  responsive?: { intro: string; assets: Asset[] };
  gallery: Asset[];
};

const emptyCase = (slug: string) => ({
  overview:
    "Overview placeholder — two or three sentences on what the product is, who it serves, and what The Mark was brought in to do.",
  challenge:
    "Challenge placeholder — the knot that needed untangling. What made this hard: a legacy process, a confusing journey, scattered requirements, a product people avoided using.",
  ux: {
    intro:
      "UX placeholder — the thinking before the pixels: research notes, journey maps, information architecture, flows and wireframes.",
    assets: [
      { alt: `${slug} — user flow placeholder`, span: "full", ratio: "16/10" },
      { alt: `${slug} — wireframe placeholder`, span: "half", ratio: "4/3" },
      { alt: `${slug} — architecture placeholder`, span: "half", ratio: "4/3" },
    ] as Asset[],
  },
  ui: {
    intro:
      "UI placeholder — the visual system: type, colour, components, and the screens they build up into.",
    assets: [
      { alt: `${slug} — key screen placeholder`, span: "full", ratio: "16/10" },
    ] as Asset[],
  },
  responsive: {
    intro:
      "Responsive placeholder — how the experience holds up from desktop down to mobile.",
    assets: [
      { alt: `${slug} — desktop placeholder`, span: "half", ratio: "16/10", caption: "Desktop" },
      { alt: `${slug} — tablet placeholder`, span: "half", ratio: "4/3", caption: "Tablet" },
      { alt: `${slug} — mobile placeholder`, span: "half", ratio: "9/16", caption: "Mobile" },
    ] as Asset[],
  },
  gallery: [
    { alt: `${slug} — gallery placeholder 1`, span: "half", ratio: "4/3" },
    { alt: `${slug} — gallery placeholder 2`, span: "half", ratio: "4/3" },
    { alt: `${slug} — gallery placeholder 3`, span: "full", ratio: "16/10" },
  ] as Asset[],
});

export const projects: Project[] = [
  {
    slug: "project-01",
    name: "Project 01",
    isPlaceholder: true,
    year: "Year",
    industry: "Industry",
    platform: "Platform",
    services: ["UX", "UI", "Product Design"],
    accent: "mark",
    size: "hero",
    thumb: { alt: "Project 01 thumbnail placeholder", ratio: "16/10" },
    hero: { alt: "Project 01 hero placeholder", ratio: "16/10" },
    ...emptyCase("Project 01"),
  },
  {
    slug: "project-02",
    name: "Project 02",
    isPlaceholder: true,
    year: "Year",
    industry: "Industry",
    platform: "Mobile",
    services: ["UX Research", "UI Design"],
    accent: "pink",
    size: "tall",
    thumb: { alt: "Project 02 thumbnail placeholder", ratio: "3/4" },
    hero: { alt: "Project 02 hero placeholder", ratio: "16/10" },
    ...emptyCase("Project 02"),
  },
  {
    slug: "project-03",
    name: "Project 03",
    isPlaceholder: true,
    year: "Year",
    industry: "Industry",
    platform: "Web App",
    services: ["Product Strategy", "UX", "Design System"],
    accent: "teal",
    size: "standard",
    thumb: { alt: "Project 03 thumbnail placeholder", ratio: "4/3" },
    hero: { alt: "Project 03 hero placeholder", ratio: "16/10" },
    ...emptyCase("Project 03"),
  },
  {
    slug: "project-04",
    name: "Project 04",
    isPlaceholder: true,
    year: "Year",
    industry: "Industry",
    platform: "Website",
    services: ["UX", "UI", "Webflow-ready build"],
    accent: "ink",
    size: "wide",
    thumb: { alt: "Project 04 thumbnail placeholder", ratio: "16/10" },
    hero: { alt: "Project 04 hero placeholder", ratio: "16/10" },
    ...emptyCase("Project 04"),
  },
  {
    slug: "project-05",
    name: "Project 05",
    isPlaceholder: true,
    year: "Year",
    industry: "Industry",
    platform: "Dashboard",
    services: ["Information Architecture", "UI"],
    accent: "mark",
    size: "standard",
    thumb: { alt: "Project 05 thumbnail placeholder", ratio: "4/3" },
    hero: { alt: "Project 05 hero placeholder", ratio: "16/10" },
    ...emptyCase("Project 05"),
  },
  {
    slug: "project-06",
    name: "Project 06",
    isPlaceholder: true,
    year: "Year",
    industry: "Industry",
    platform: "Mobile App",
    services: ["UX", "Prototyping"],
    accent: "pink",
    size: "tall",
    thumb: { alt: "Project 06 thumbnail placeholder", ratio: "3/4" },
    hero: { alt: "Project 06 hero placeholder", ratio: "16/10" },
    ...emptyCase("Project 06"),
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const accentVar: Record<Project["accent"], string> = {
  mark: "var(--color-mark)",
  pink: "var(--color-pink)",
  teal: "var(--color-teal)",
  ink: "var(--color-ink)",
};
