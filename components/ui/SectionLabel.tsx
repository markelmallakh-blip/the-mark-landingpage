"use client";

import type { CSSProperties } from "react";
import { useEntered } from "./Reveal";

/**
 * The look every eyebrow on the page shares: a small sticker, tilted, sitting
 * so close to its headline that it just touches the first line.
 */
/** The one angle every eyebrow sits at, and where it swings in from. */
export const EYEBROW_TILT = -3;
export const EYEBROW_FROM = 16;

/**
 * The ring around the sticker is painted in the colour of whatever is behind
 * it (--cut), so where it crosses the headline it reads as a bite taken out
 * of the letters rather than an outline.
 */
export const eyebrowPill = (onDark: boolean) =>
  `relative z-10 -mb-2.5 block w-fit origin-left rounded-full border-[3px] border-[var(--cut)] px-3 py-1.5 text-[0.6875rem] font-semibold uppercase leading-none tracking-[0.08em] md:-mb-3 md:border-4 md:px-3.5 md:py-[0.4375rem] md:text-[0.75rem] ${
    onDark ? "bg-paper text-ink" : "bg-mark text-paper"
  }`;

/** The eyebrow: the section's name on a tilted sticker that drops into place. */
export function SectionLabel({
  children,
  tone = "ink",
  cut,
  className = "",
}: {
  /** Accepted for older call sites; sections aren't numbered. */
  index?: string;
  children: string;
  tone?: "ink" | "paper";
  /** The colour behind the sticker. Defaults to white, or ink on dark. */
  cut?: string;
  className?: string;
}) {
  const [ref, entered] = useEntered<HTMLParagraphElement>();
  const onDark = tone === "paper";
  return (
    <p
      ref={ref}
      data-reveal="eyebrow"
      data-in={entered ? "" : undefined}
      style={{ "--cut": cut ?? `var(--color-${onDark ? "ink" : "paper"})` } as CSSProperties}
      className={`eyebrow-pill ${eyebrowPill(onDark)} ${className}`}
    >
      {children}
    </p>
  );
}
