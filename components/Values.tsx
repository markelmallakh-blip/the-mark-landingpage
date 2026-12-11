import type { ReactNode } from "react";
import { Dot, SectionHeader } from "./ui/SectionHeader";

/**
 * Why us — four promises as a bento of bold tiles: one line each, a big
 * graphic doing the talking, and the brand colours carrying the rhythm.
 */
function Tile({
  title,
  line,
  art,
  tone,
  className = "",
}: {
  title: string;
  line: string;
  art: ReactNode;
  tone: "mark" | "ink" | "soft";
  className?: string;
}) {
  const tones = {
    mark: "bg-mark text-paper",
    ink: "bg-ink text-paper",
    soft: "bg-paper-2 text-ink",
  } as const;
  return (
    <li
      className={`relative isolate flex min-h-[17rem] flex-col justify-between gap-10 overflow-hidden rounded-mark-lg p-7 md:min-h-[20rem] md:p-9 ${tones[tone]} ${className}`}
    >
      <div aria-hidden="true" className="pointer-events-none">
        {art}
      </div>
      <div className="relative">
        <h3 className="max-w-[16ch] font-display text-[clamp(1.75rem,2.6vw,2.5rem)] font-bold leading-[1.02] tracking-[-0.03em]">
          {title}
        </h3>
        <p className={`mt-3 text-[0.9375rem] ${tone === "soft" ? "text-ink-3" : "text-paper/75"}`}>
          {line}
        </p>
      </div>
    </li>
  );
}

const big = "block whitespace-nowrap font-display font-bold leading-[0.8] tracking-[-0.06em] text-[clamp(2.75rem,8vw,7.5rem)]";

export function Values() {
  return (
    <section
      id="why-us"
      className="scroll-mt-24 py-24 md:py-32"
      aria-labelledby="values-title"
    >
      <div className="container-mark">
        <SectionHeader
          index="05"
          label="Why us"
          id="values-title"
          title={
            <>
              Less agency drama. More good work
              <Dot />
            </>
          }
        />

        <ul className="mt-16 grid gap-5 md:mt-20 md:grid-cols-5">
          <Tile
            tone="mark"
            className="md:col-span-3"
            title="No surprise invoices."
            line="The price we agree on is the price you pay."
            art={<span className={`${big} text-paper/20`}>0 surprises</span>}
          />
          <Tile
            tone="ink"
            className="md:col-span-2"
            title="Made for you. Not recycled."
            line="No templates with your logo on top."
            art={
              <span className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className={`h-16 w-12 rounded-md border ${
                      i === 1 ? "border-mark bg-mark" : "border-paper/20"
                    }`}
                  />
                ))}
              </span>
            }
          />
          <Tile
            tone="soft"
            className="md:col-span-2"
            title="Figma can wait."
            line="We plan first, so you don’t redesign later."
            art={
              <span className="flex flex-col gap-2">
                <span className="h-2 w-28 rounded-full bg-mark" />
                <span className="h-2 w-20 rounded-full bg-ink/15" />
                <span className="h-2 w-24 rounded-full bg-ink/15" />
              </span>
            }
          />
          <Tile
            tone="soft"
            className="md:col-span-3"
            title="Yes, you can change your mind."
            line="Feedback is part of the process, not a problem."
            art={<span className={`${big} text-mark/20`}>v2, v3…</span>}
          />
        </ul>
      </div>
    </section>
  );
}
