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
import { SectionLabel } from "./ui/SectionLabel";

/**
 * Why us — four promises as a stack of tinted sheets. Each one sticks under
 * the last as you scroll, leaving its label showing, and settles back a
 * little as the next sheet lands on top of it.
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

/** One shade per sheet, alternating cool grey and a wash of the brand blue. */
const shades = ["#f1f2f6", "#e4e8ff", "#e8eaf1", "#d8dcff"];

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
  // As the next sheets land on top, this one settles back: a touch smaller
  // and slightly out of focus, more so the deeper it ends up in the pile.
  const behind = total - 1 - index;
  const from = index / total;
  const scale = useTransform(progress, [from, 1], [1, 1 - behind * 0.03]);
  const filter = useTransform(progress, [from, 1], [0, behind * 1.1], { clamp: true });
  const blur = useTransform(filter, (b) => (b < 0.05 ? "none" : `blur(${b.toFixed(2)}px)`));

  return (
    <motion.li
      style={{
        scale: still ? 1 : scale,
        filter: still ? undefined : blur,
        top: `calc(var(--nav-h) + 0.75rem + ${index} * var(--tab))`,
        backgroundColor: shades[index % shades.length],
      }}
      className="sticky origin-top overflow-hidden rounded-mark-lg border border-ink/10 shadow-[0_-18px_40px_-28px_rgba(11,13,31,0.35)] will-change-transform"
    >
      <div className="grid min-h-[20rem] gap-6 px-5 pb-6 pt-4 md:min-h-[23rem] md:grid-cols-12 md:gap-6 md:px-8 md:pb-8 md:pt-6">
        <div className="flex flex-col justify-between gap-6 md:col-span-6">
          <div>
            <SectionLabel cut={shades[index % shades.length]}>{promise.tab}</SectionLabel>
            <h3 className="display-condensed max-w-[11ch] text-[clamp(2.5rem,5vw,4.75rem)]">
              {promise.title}
            </h3>
          </div>
          <p className="max-w-[32ch] text-base leading-[1.55] text-ink-2 md:text-[1.0625rem]">
            {promise.line}
          </p>
        </div>
        <div
          aria-hidden="true"
          className="grid min-h-[12rem] place-items-center md:col-span-6"
        >
          {promise.art}
        </div>
      </div>
    </motion.li>
  );
}

export function Values() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  // The section arrives as a white sheet sliding up over the dark one above
  // (which stays put underneath): inset with round shoulders at first, then
  // opening out to the full width of the page.
  const { scrollYProgress: arriving } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.28"],
  });
  const sheetScale = useTransform(arriving, [0, 1], [0.88, 1]);
  const shoulder = useTransform(arriving, [0, 0.85, 1], [36, 22, 0]);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative z-10 scroll-mt-24"
      aria-labelledby="values-title"
    >
      <motion.div
        style={
          reduced
            ? undefined
            : {
                scale: sheetScale,
                borderTopLeftRadius: shoulder,
                borderTopRightRadius: shoulder,
              }
        }
        className="origin-top bg-paper py-24 md:py-32"
      >
        <div className="container-mark">
          <SectionHeader
            label="Why us"
            id="values-title"
            title="Less drama. More good work"
          />

          {/* --tab: how much of a covered sheet stays showing — just its label. */}
          <ul
            ref={listRef}
            className="mt-14 flex flex-col gap-6 [--tab:2.625rem] md:mt-20 md:[--tab:3.25rem]"
          >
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
      </motion.div>
    </section>
  );
}
