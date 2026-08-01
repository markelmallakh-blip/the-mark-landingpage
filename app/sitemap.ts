import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/* Required by output: "export" — generate this once at build time. */
export const dynamic = "force-static";

/**
 * One page, so one entry. Case studies live in overlays on the same URL —
 * if they ever become real routes, add them here.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
