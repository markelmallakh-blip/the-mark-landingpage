"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { projects } from "@/lib/projects";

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

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !seen || reduced) return;
    const run = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v)).padStart(2, "0");
      },
    });
    return () => run.stop();
  }, [seen, reduced, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(to).padStart(2, "0")}
    </span>
  );
}

export function Insights() {
  return (
    <section data-nav="dark" aria-label="The Mark in numbers" className="bg-ink text-paper">
      <div className="container-mark py-16 md:py-24">
        <p className="max-w-[40ch] text-lg leading-[1.5] text-paper/70 md:text-xl">
          A small studio with a wide spread of work, designed for clients across
          the Middle East.
        </p>
        <dl className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 md:mt-16 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-4 border-t border-paper/15 pt-6">
              <dd className="order-1 font-display text-[clamp(3.5rem,7vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.05em]">
                <Count to={f.value} />
                <span className="text-mark">.</span>
              </dd>
              <dt className="order-2 max-w-[24ch] text-[0.9375rem] leading-[1.45] text-paper/65">
                {f.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
