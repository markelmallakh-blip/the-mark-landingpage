/**
 * Static export, built for GitHub Pages.
 *
 * A project site is served from a subpath (…github.io/the-mark-landingpage),
 * so every asset URL needs that prefix. A custom domain serves from the root
 * and must NOT have it. That's the one switch between the two, so it lives in
 * an env var rather than being hardcoded: set NEXT_PUBLIC_BASE_PATH to "" when
 * the-mark-eg.com is attached.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,

  basePath,
  assetPrefix: basePath || undefined,

  images: {
    /* No server to optimise on. Source images must be right-sized already. */
    unoptimized: true,
  },

  /* Static hosts serve /path/ as /path/index.html. */
  trailingSlash: true,
};

export default nextConfig;
