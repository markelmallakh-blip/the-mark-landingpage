"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { stats, type Stat } from "@/lib/site";
import { Reveal } from "./ui/Reveal";

/**
 * Counts up to a real number — or, while the real number is still unknown,
 * shuffles and settles on "XX". No invented figures, no dead layout.
 */
function Counter({ value }: { value: number | null }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(value === null ? "XX" : "0");

  useEffect(() => {
    if (!inView) return;

    if (value === null) {
      if (reduced) return setDisplay("XX");
      let frame = 0;
      const id = setInterval(() => {
        frame += 1;
        if (frame > 11) {
          clearInterval(id);
          setDisplay("XX");
          return;
        }
        setDisplay(String(Math.floor(10 + Math.random() * 89)));
      }, 55);
      return () => clearInterval(id);
    }

    if (reduced) return setDisplay(String(value));

    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, value, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

function StatBlock({ stat, index }: { stat: Stat; index: number }) {
  return (
    <Reveal
      delay={index * 0.07}
      className="hairline flex flex-col gap-2 pt-4 md:pt-5"
    >
      <span className="display-lg font-display font-bold leading-[0.85] tracking-[-0.04em]">
        <Counter value={stat.value} />
        <span className="text-mark">{stat.suffix}</span>
      </span>
      <span className="text-[0.9375rem] text-ink-2">{stat.label}</span>
      {stat.value === null && (
        <span className="label-mono text-ink-3/70">To be confirmed</span>
      )}
    </Reveal>
  );
}

export function Stats() {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-4 md:gap-x-8">
      {stats.map((stat, i) => (
        <StatBlock key={stat.label} stat={stat} index={i} />
      ))}
    </div>
  );
}
