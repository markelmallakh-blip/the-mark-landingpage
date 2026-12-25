"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/lib/projects";
import { Reveal } from "./ui/Reveal";

/**
 * A few plain facts, straight after the film. Every number is counted from
 * the work on this page, so it stays true as projects are added.
 */
const markets = new Set(
  projects.flatMap((p) => {
    const found: string[] = [];
    if (/egypt/i.test(p.location)) found.push("Egypt");
    if (/saudi/i.test(p.location)) found.push("Saudi Arabia");
    if (/uae|emirates/i.test(p.location)) found.push("UAE");
    return found;
  })
);
const industries = new Set(projects.map((p) => p.industry));
const kinds = new Set(projects.map((p) => p.platform));

const facts = [
  { value: industries.size, label: "Industries, from pet food to solar farms" },
  { value: kinds.size, label: "Kinds of product: shops, booking flows, corporate sites and more" },
  { value: markets.size, label: `Markets: ${[...markets].join(", ").replace(/, ([^,]*)$/, " and $1")}` },
  { value: 2, label: "Languages, with right-to-left Arabic built in" },
];

/** One column of a number: its digits ride up past the window until the last one lands. */
function Reel({ digits, run, delay }: { digits: number[]; run: boolean; delay: number }) {
  return (
    <span className="inline-block h-[1em] overflow-hidden">
      <span
        className="flex flex-col items-center transition-transform duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          transform: run ? `translateY(-${digits.length - 1}em)` : undefined,
          transitionDelay: `${delay}ms`,
        }}
      >
        {digits.map((d, i) => (
          <span key={i} className="block h-[1em] leading-none">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Counts up to `to` when it comes into view, each digit rolling like a meter. */
function Count({ to, delay }: { to: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduced = useReducedMotion();
  const run = seen || !!reduced;

  const tens = Math.floor(to / 10);
  const units = to % 10;
  // The tens count straight up; the units go once round the dial first, so
  // even a small number is seen counting.
  const tensReel = Array.from({ length: tens + 1 }, (_, i) => i);
  const unitsReel = [...Array.from({ length: 10 }, (_, i) => i), ...Array.from({ length: units + 1 }, (_, i) => i)];

  return (
    <span ref={ref} className="inline-flex tabular-nums leading-none">
      <span className="sr-only">{to}</span>
      <span aria-hidden="true" className="inline-flex">
        <Reel digits={tensReel} run={run} delay={delay} />
        <Reel digits={unitsReel} run={run} delay={delay + 90} />
      </span>
    </span>
  );
}

export function Insights() {
  return (
    <section aria-label="The Mark in numbers">
      <div className="container-mark pb-20 md:pb-28">
        <dl className="grid grid-cols-2 gap-x-5 gap-y-10 pt-16 md:pt-20 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08} className="flex flex-col gap-3">
              <dd className="display-condensed order-1 flex items-end text-[clamp(3rem,5.4vw,5rem)]">
                <Count to={f.value} delay={250 + i * 120} />
                <span aria-hidden="true" className="block h-[1em] leading-none text-mark">
                  .
                </span>
              </dd>
              <dt className="order-2 max-w-[26ch] text-[0.9375rem] leading-[1.45] text-ink-2">
                {f.label}
              </dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
