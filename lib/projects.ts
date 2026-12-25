/**
 * PROJECT DATA
 * ------------------------------------------------------------------
 * Every case study comes from public/work/<slug>/: the screens, and a
 * notes.json with the copy. `node scripts/build-work.mjs` collects them into
 * lib/work.json, which is what the page reads. To add a project, add a folder
 * and run the script — no JSX changes.
 */
import work from "./work.json";

export type Shot = {
  /** Path under /public. */
  src: string;
  alt: string;
  /** Which page or screen it is, e.g. "Homepage". */
  label: string;
  /** Pixel size of the file, so frames never crop or stretch it. */
  w: number;
  h: number;
};

/** A screenshot's own shape, as a CSS aspect-ratio. */
export const shotRatio = (s: Shot) => `${s.w} / ${s.h}`;

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  industry: string;
  location: string;
  platform: string;
  services: string[];
  language: string;
  brand: { primary: string; accent: string; background: string };
  /** Live site, when there is one. */
  url: string;
  overview: string;
  challenge: string;
  approach: string;
  visual: string;
  highlights: string[];
  cover: Shot;
  /** The whole homepage, for the scrolling browser. */
  full: Shot | null;
  /** Viewport-sized desktop screens. */
  pages: Shot[];
  /** Other full-length pages. */
  fulls: Shot[];
  mobile: Shot[];
};

export const projects = work as Project[];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const getNextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
