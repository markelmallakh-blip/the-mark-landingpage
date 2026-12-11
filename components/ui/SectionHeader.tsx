import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/**
 * One header for every section, so the page has a single rhythm:
 * label on a hairline, headline left, supporting copy right.
 */
export function SectionHeader({
  index,
  label,
  id,
  title,
  intro,
  tone = "ink",
}: {
  index: string;
  label: string;
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "ink" | "paper";
}) {
  const onBlue = tone === "paper";
  return (
    <div>
      <Reveal
        className={`flex items-center justify-between border-b pb-5 ${
          onBlue ? "border-paper/25" : "border-line"
        }`}
      >
        <SectionLabel index={index} tone={tone}>
          {label}
        </SectionLabel>
      </Reveal>

      <div className="mt-10 grid gap-y-6 md:mt-14 lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <Reveal delay={0.04} className="lg:col-span-7">
          <h2
            id={id}
            className="max-w-[18ch] font-display text-[clamp(2.5rem,5vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.035em]"
          >
            {title}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <p
              className={`text-lg leading-[1.55] ${
                onBlue ? "text-paper/80" : "text-ink-3"
              }`}
            >
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}

/**
 * The brand full stop — drawn as a circle, and a stop for the travelling dot
 * (components/TravelingDot.tsx), which docks here as the reader passes.
 */
export function Dot({
  tone = "mark",
  at,
}: {
  tone?: "mark" | "paper";
  /** For a full stop inside a pinned section: see data-dot-at in TravelingDot. */
  at?: number;
}) {
  return (
    <span
      data-dot-stop=""
      data-dot-at={at}
      aria-hidden="true"
      className={`dot-mark ${tone === "paper" ? "bg-paper" : "bg-mark"}`}
    />
  );
}
