"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { InvoiceArt, MadeArt, PlanArt, VersionsArt } from "./ui/PromiseArt";
import { SectionHeader } from "./ui/SectionHeader";

/**
 * Why us — four promises as a stack of sheets. Each one sticks under the last
 * as you scroll, leaving its tab showing, and settles back a little as the
 * next sheet lands on top of it.
 */
const promises: { tab: string; title: string; line: string; art: ReactNode }[] = [
  {
    tab: "Fixed price",
    title: "No surprise invoices",
    line: "The price we agree on is the price you pay.",
    art: <InvoiceArt />,
  },
  {
    tab: "Made for you",
    title: "Made for you, not recycled",
    line: "No templates with your logo on top.",
    art: <MadeArt />,
  },
  {
    tab: "Plan first",
    title: "Plan first, design second",
    line: "We map the whole journey before we draw a screen, so nothing gets redone later.",
    art: <PlanArt />,
  },
  {
    tab: "Open to change",
    title: "Change your mind",
    line: "Feedback is part of the process, not a problem.",
    art: <VersionsArt />,
  },
];

/** Height of the tab that stays showing once a sheet is covered. */
const TAB_REM = 3.5;

function Sheet({
  index,
  total,
  progress,
  still,
  promise,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  still: boolean;
  promise: (typeof promises)[number];
}) {
  // Sheets further down the pile sit back a touch more.
  const behind = total - 1 - index;
  const scale = useTransform(progress, [index / total, 1], [1, 1 - behind * 0.025]);

  return (
    <motion.li
      style={{
        scale: still ? 1 : scale,
        top: `calc(var(--nav-h) + 0.75rem + ${index * TAB_REM}rem)`,
      }}
      className="sticky origin-top overflow-hidden rounded-mark-lg border border-ink/15 bg-paper shadow-[0_-18px_40px_-28px_rgba(11,13,31,0.35)] will-change-transform"
    >
      <p
        className="flex items-center gap-3 border-b border-line px-5 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] md:px-8"
        style={{ height: `${TAB_REM}rem` }}
      >
        <span aria-hidden="true" className="size-2 rounded-full bg-mark" />
        {promise.tab}
      </p>

      <div className="grid min-h-[20rem] gap-8 p-5 md:min-h-[23rem] md:grid-cols-12 md:gap-6 md:p-8">
        <div className="flex flex-col justify-between gap-6 md:col-span-6">
          <h3 className="display-condensed max-w-[11ch] text-[clamp(2.5rem,5vw,4.75rem)]">
            {promise.title}
          </h3>
          <p className="max-w-[32ch] text-base leading-[1.55] text-ink-2 md:text-[1.0625rem]">
            {promise.line}
          </p>
        </div>
        <div
          aria-hidden="true"
          className="grid min-h-[12rem] place-items-center overflow-hidden rounded-mark bg-paper-2 p-3 md:col-span-6 md:p-6"
        >
          {promise.art}
        </div>
      </div>
    </motion.li>
  );
}

export function Values() {
  const listRef = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="why-us" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="values-title">
      <div className="container-mark">
        <SectionHeader
          label="Why us"
          id="values-title"
          title="Less drama. More good work"
        />

        <ul ref={listRef} className="mt-14 flex flex-col gap-6 md:mt-20">
          {promises.map((p, i) => (
            <Sheet
              key={p.tab}
              index={i}
              total={promises.length}
              progress={scrollYProgress}
              still={!!reduced}
              promise={p}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
