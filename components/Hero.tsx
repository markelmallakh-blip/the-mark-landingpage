"use client";

import { motion, useReducedMotion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";
import { MarkButton } from "./ui/Button";
import { ArrowDown, ArrowUpRight } from "./ui/Marks";

/**
 * The headline is set the way the logo is: heavy blue words stacked tight
 * enough to overlap, each line cut out of the one above by a white outline.
 * Alternating indents echo "The" sitting right of "mark".
 */
const lines = [
  { text: "Good ideas", indent: "" },
  { text: "deserve a", indent: "pl-[8vw]" },
  { text: "great digital", indent: "" },
  { text: "experience.", indent: "pl-[14vw]" },
];

const services = [
  "UX Strategy",
  "Product Design",
  "UI Design",
  "Websites",
  "Mobile Apps",
];

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      className="relative pb-0 pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4rem)]"
      aria-labelledby="hero-title"
    >
      <div className="container-mark">
        <motion.p
          className="mb-8 flex items-center gap-2.5 text-[0.9375rem] font-medium text-ink-3 md:mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-mark opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-mark" />
          </span>
          UX &amp; product design studio
        </motion.p>

        <h1
          id="hero-title"
          className="font-display text-[clamp(3.25rem,10.8vw,12rem)] font-extrabold leading-[0.74] tracking-[-0.055em] text-mark"
        >
          {lines.map((line, i) => (
            <motion.span
              key={line.text}
              className={`relative block ${line.indent} ${i > 0 ? "stack-cut" : ""}`}
              style={{ zIndex: i }}
              initial={{ opacity: 0, y: reduced ? 0 : "40%" }}
              animate={{ opacity: 1, y: "0%" }}
              transition={{
                duration: reduced ? 0.3 : 1.1,
                ease: easeOutExpo,
                delay: reduced ? 0 : 0.15 + i * 0.09,
              }}
            >
              {line.text}
            </motion.span>
          ))}
        </h1>

        <div className="mt-14 grid gap-y-10 border-t border-line pt-8 md:mt-20 md:grid-cols-12 md:gap-x-6 md:pt-10">
          <motion.p
            className="max-w-[40ch] text-lg leading-[1.5] text-ink-2 md:col-span-5 md:text-xl"
            initial={{ opacity: 0, y: reduced ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.55 }}
          >
            We turn ideas, messy flows, and ambitious plans into digital
            products people actually enjoy using.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-start gap-3 md:col-span-4"
            initial={{ opacity: 0, y: reduced ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.65 }}
          >
            <MarkButton href="#lets-talk" size="lg" className="w-full sm:w-auto">
              Start a project
              <ArrowUpRight className="size-4" />
            </MarkButton>
            <MarkButton
              href="#work"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              See our work
              <ArrowDown className="size-4" />
            </MarkButton>
          </motion.div>

          <motion.ul
            className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[0.9375rem] md:col-span-3 md:grid-cols-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            aria-label="What we do"
          >
            {services.map((s, i) => (
              <li key={s} className="flex items-baseline gap-3 text-ink-2">
                <span className="w-5 font-mono text-[0.6875rem] text-mark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      <Marquee />
    </section>
  );
}

/** A blue band of what we do — the logo colour at full volume. */
function Marquee() {
  const items = [
    "UX Strategy",
    "Product Design",
    "UI Design",
    "Design Systems",
    "Websites",
    "Mobile Apps",
    "Prototypes",
  ];
  const row = (hidden: boolean) => (
    <ul
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {items.map((s) => (
        <li key={s} className="flex items-center">
          <span className="px-6 font-display text-[clamp(1.75rem,3.4vw,3rem)] font-extrabold tracking-[-0.03em] md:px-10">
            {s}
          </span>
          <span className="size-3 rounded-[3px] bg-paper md:size-4 md:rounded-[4px]" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="mt-20 overflow-hidden bg-mark py-6 text-paper md:mt-28 md:py-8">
      <div className="marquee flex w-max motion-reduce:animate-none">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
