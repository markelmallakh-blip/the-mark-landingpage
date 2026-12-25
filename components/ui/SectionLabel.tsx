"use client";

import { useEntered } from "./Reveal";

/**
 * The look every eyebrow on the page shares: a small sticker, tilted, sitting
 * so close to its headline that it just touches the first line.
 */
/** The one angle every eyebrow sits at, and where it swings in from. */
export const EYEBROW_TILT = 3;
export const EYEBROW_FROM = -16;

export const eyebrowPill = (onDark: boolean) =>
  `relative z-10 -mb-1 block w-fit origin-left rounded-full px-3 py-1.5 text-[0.6875rem] font-semibold uppercase leading-none tracking-[0.08em] md:px-3.5 md:py-[0.4375rem] md:text-[0.75rem] ${
    onDark
      ? "bg-paper text-ink shadow-[0_10px_24px_-12px_rgba(0,0,0,0.6)]"
      : "bg-mark text-paper shadow-[0_10px_22px_-12px_rgba(39,50,250,0.85)]"
  }`;

/** The eyebrow: the section's name on a tilted sticker that drops into place. */
export function SectionLabel({
  children,
  tone = "ink",
  className = "",
}: {
  /** Accepted for older call sites; sections aren't numbered. */
  index?: string;
  children: string;
  tone?: "ink" | "paper";
  className?: string;
}) {
  const [ref, entered] = useEntered<HTMLParagraphElement>();
  const onDark = tone === "paper";
  return (
    <p
      ref={ref}
      data-reveal="eyebrow"
      data-in={entered ? "" : undefined}
      className={`eyebrow-pill ${eyebrowPill(onDark)} ${className}`}
    >
      {children}
    </p>
  );
}
