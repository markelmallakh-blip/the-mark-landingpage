"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { MaskText, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { easeOutExpo } from "@/lib/motion";

/* Four cards, four different compositions — same spacing system underneath. */

const cardBase =
  "relative flex flex-col justify-between overflow-hidden rounded-mark-lg border border-line p-6 md:p-9";

function NoSurprises() {
  const rows = [
    { label: "Agreed scope", value: "As quoted", muted: false },
    { label: "Agreed price", value: "As quoted", muted: false },
    { label: "Mystery fee, week 6", value: "—", muted: true },
  ];

  return (
    <Reveal className={`${cardBase} bg-paper-2 lg:col-span-7`}>
      <div>
        <p className="label-mono text-ink-3">Value 01</p>
        <h3 className="display-md font-display mt-4 max-w-[12ch]">
          No surprise invoices 👀
        </h3>
        <p className="mt-4 max-w-[46ch] text-base leading-[1.6] text-ink-2 md:text-lg">
          The price we agree on is the price you pay. Clear scope. Transparent
          pricing. No mysterious fees appearing halfway through the project.
        </p>
      </div>

      <ul className="mt-10 divide-y divide-line border-t border-line">
        {rows.map((row) => (
          <li
            key={row.label}
            className={`flex items-center justify-between gap-4 py-3 text-[0.9375rem] ${
              row.muted ? "text-ink-3 line-through decoration-mark/70" : "text-ink"
            }`}
          >
            <span>{row.label}</span>
            <span className="label-mono">{row.value}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function MadeForYou() {
  return (
    <Reveal
      delay={0.06}
      className={`${cardBase} grain border-transparent bg-ink text-paper lg:col-span-5`}
    >
      <div>
        <p className="label-mono text-paper/60">Value 02</p>
        <h3 className="display-md font-display mt-4 max-w-[11ch]">
          Made for you. Not recycled.
        </h3>
        <p className="mt-4 text-base leading-[1.6] text-paper/75 md:text-lg">
          Your product deserves its own identity. Every experience is designed
          around your business, users, and goals — not pulled from a template
          with your logo dropped on top.
        </p>
      </div>

      {/* three identical templates, and the one that isn't */}
      <div className="mt-10 flex items-end gap-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-16 flex-1 rounded-lg border border-paper/15 bg-paper/[0.06]"
          />
        ))}
        <div className="h-24 flex-1 rounded-lg bg-mark" />
      </div>
    </Reveal>
  );
}

function ListenFirst() {
  return (
    <Reveal
      delay={0.04}
      className={`${cardBase} bg-paper-2 lg:col-span-5`}
    >
      <div>
        <p className="label-mono text-ink-3">Value 03</p>
        <h3 className="display-md font-display mt-4 max-w-[12ch]">
          We listen before we design.
        </h3>
      </div>

      <p
        className="my-8 font-display text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[0.9] tracking-[-0.04em] text-mark"
        aria-hidden="true"
      >
        Figma can wait.
      </p>

      <p className="text-base leading-[1.6] text-ink-2 md:text-lg">
        <span className="sr-only">Figma can wait. </span>We start by
        understanding your idea, requirements, users, and business before
        touching the pixels. A little planning saves a lot of painful
        redesigning later.
      </p>
    </Reveal>
  );
}

const swatches = [
  { name: "Mark blue", value: "var(--color-mark)" },
  { name: "Teal", value: "var(--color-teal)" },
  { name: "Pink", value: "var(--color-pink)" },
  { name: "Ink", value: "var(--color-ink)" },
];

function ChangeYourMind() {
  const [picked, setPicked] = useState(0);
  const reduced = useReducedMotion();

  return (
    <Reveal delay={0.1} className={`${cardBase} bg-paper-2 lg:col-span-7`}>
      <div>
        <p className="label-mono text-ink-3">Value 04</p>
        <h3 className="display-md font-display mt-4 max-w-[14ch]">
          Yes, you can change your mind.
        </h3>
        <p className="mt-4 max-w-[48ch] text-base leading-[1.6] text-ink-2 md:text-lg">
          Feedback is part of the process. We&rsquo;re open to edits and
          iterations throughout the project. The goal isn&rsquo;t simply getting
          screens approved — it&rsquo;s delivering something you&rsquo;re
          genuinely happy to launch.
        </p>
      </div>

      {/* Go on, change it. */}
      <div className="mt-10 flex flex-wrap items-center gap-5">
        <motion.div
          className="grid h-20 w-32 shrink-0 place-items-center rounded-xl text-[0.8125rem] font-medium text-white"
          animate={{ backgroundColor: swatches[picked].value }}
          transition={reduced ? { duration: 0 } : { duration: 0.45, ease: easeOutExpo }}
        >
          Version {picked + 1}
        </motion.div>

        <fieldset className="flex items-center gap-2.5">
          <legend className="label-mono mb-2 text-ink-3">
            Try another direction
          </legend>
          {swatches.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => setPicked(i)}
              aria-label={s.name}
              aria-pressed={picked === i}
              className={`size-8 rounded-full transition-transform duration-300 hover:scale-110 ${
                picked === i ? "ring-2 ring-ink ring-offset-2 ring-offset-paper-2" : ""
              }`}
              style={{ background: s.value }}
            />
          ))}
        </fieldset>
      </div>
    </Reveal>
  );
}

export function Values() {
  return (
    <section
      id="why-us"
      className="scroll-mt-24 py-24 md:py-32 lg:py-40"
      aria-labelledby="values-title"
    >
      <div className="container-mark">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-3">
            <SectionLabel index="05">Why us</SectionLabel>
          </Reveal>
          <div className="lg:col-span-9">
            <MaskText
              as="h2"
              id="values-title"
              lines={[
                "Less agency drama.",
                <>
                  More good work<span className="text-mark">.</span>
                </>,
              ]}
              className="display-lg font-display max-w-[14ch]"
            />
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:mt-20 lg:grid-cols-12 lg:gap-6">
          <NoSurprises />
          <MadeForYou />
          <ListenFirst />
          <ChangeYourMind />
        </div>
      </div>
    </section>
  );
}
