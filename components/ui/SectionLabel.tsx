"use client";

import { useEntered } from "./Reveal";

/** The eyebrow: the brand dot, which pops in, and the section's name. */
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
      className={`flex items-center gap-3 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] ${
        onDark ? "text-paper" : "text-ink"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`eyebrow-dot size-2.5 shrink-0 rounded-full ${onDark ? "bg-paper" : "bg-mark"}`}
      />
      {children}
    </p>
  );
}
