import type { ReactNode } from "react";
import { Headline, Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

/**
 * One header for every section, so the page has a single rhythm: the eyebrow
 * rules the section off, the headline comes up word by word, and the
 * supporting line sits to its right.
 */
export function SectionHeader({
  label,
  id,
  title,
  intro,
  tone = "ink",
  cut,
  dot = true,
}: {
  /** Accepted for older call sites; sections aren't numbered. */
  index?: string;
  label: string;
  id: string;
  /** Keep it short: it's set in large capitals. */
  title: string;
  intro?: ReactNode;
  tone?: "ink" | "paper";
  /** The section's background, for the ring cut around the eyebrow. */
  cut?: string;
  /** End the headline with the brand full stop. */
  dot?: boolean;
}) {
  const onBlue = tone === "paper";
  return (
    <div>
      <SectionLabel tone={tone} cut={cut}>{label}</SectionLabel>

      <div className="grid gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-6">
        <Headline
          id={id}
          text={title}
          end={dot ? <Dot tone={onBlue ? "paper" : "mark"} /> : undefined}
          className="heading-section max-w-[14ch] lg:col-span-8"
        />
        {intro && (
          <Reveal delay={0.25} className="lg:col-span-4 lg:col-start-9">
            <p
              className={`max-w-[44ch] text-base leading-[1.6] md:text-[1.0625rem] ${
                onBlue ? "text-paper/80" : "text-ink-2"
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

/** The brand full stop, drawn as a circle. */
export function Dot({
  tone = "mark",
}: {
  tone?: "mark" | "paper";
  /** Accepted for older call sites. */
  at?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`dot-mark ${tone === "paper" ? "bg-paper" : "bg-mark"}`}
    />
  );
}
