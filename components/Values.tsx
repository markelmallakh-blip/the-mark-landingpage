"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
import { easeOutExpo } from "@/lib/motion";

function Card({
  index,
  title,
  children,
  visual,
  blue = false,
  delay = 0,
}: {
  index: string;
  title: ReactNode;
  children: ReactNode;
  visual: ReactNode;
  blue?: boolean;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={`flex min-h-[30rem] flex-col rounded-[1.75rem] p-7 md:rounded-[2.25rem] md:p-10 ${
        blue ? "bg-mark text-paper" : "bg-paper-2 text-ink"
      }`}
    >
      <span
        className={`font-mono text-[0.75rem] ${blue ? "text-paper/70" : "text-ink-3"}`}
      >
        {index}
      </span>
      <div className="flex flex-1 items-center py-10">{visual}</div>
      <h3 className="max-w-[14ch] font-display text-[clamp(1.875rem,3vw,2.75rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
        {title}
      </h3>
      <p
        className={`mt-4 max-w-[46ch] text-base leading-[1.6] ${
          blue ? "text-paper/80" : "text-ink-3"
        }`}
      >
        {children}
      </p>
    </Reveal>
  );
}

function InvoiceVisual() {
  const rows = [
    { label: "Agreed scope", value: "As quoted", muted: false },
    { label: "Agreed price", value: "As quoted", muted: false },
    { label: "Mystery fee, week 6", value: "—", muted: true },
  ];
  return (
    <ul className="w-full rounded-2xl bg-paper p-2 shadow-[0_18px_40px_-28px_rgba(11,13,31,0.4)]">
      {rows.map((row) => (
        <li
          key={row.label}
          className={`flex items-center justify-between gap-4 rounded-xl px-4 py-3 text-[0.9375rem] ${
            row.muted ? "text-ink-3 line-through decoration-mark" : "text-ink"
          }`}
        >
          <span className="flex items-center gap-3">
            <span
              className={`size-2 rounded-[2px] ${row.muted ? "bg-line-strong" : "bg-mark"}`}
            />
            {row.label}
          </span>
          <span className="text-[0.8125rem] text-ink-3">{row.value}</span>
        </li>
      ))}
    </ul>
  );
}

function TemplatesVisual() {
  return (
    <div className="flex w-full items-end gap-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-20 flex-1 rounded-xl border border-paper/25"
        />
      ))}
      <div className="grid h-32 flex-1 place-items-center rounded-xl bg-paper font-display text-xl font-extrabold tracking-[-0.03em] text-mark">
        Yours
      </div>
    </div>
  );
}

function FigmaCanWait() {
  return (
    <p
      className="font-display text-[clamp(2.75rem,5.4vw,4.75rem)] font-extrabold leading-[0.78] tracking-[-0.05em] text-mark"
      aria-hidden="true"
    >
      <span className="block">Figma</span>
      <span className="stack-cut relative block pl-[0.6em] [--cut:var(--color-paper-2)]">
        can wait.
      </span>
    </p>
  );
}

const swatches = [
  { name: "Mark blue", value: "#2732fa" },
  { name: "Deep blue", value: "#121786" },
  { name: "Periwinkle", value: "#7d84ff" },
  { name: "Ink", value: "#0b0d1f" },
];

function DirectionPicker() {
  const [picked, setPicked] = useState(0);
  const reduced = useReducedMotion();

  return (
    <div className="flex w-full flex-wrap items-center gap-6">
      <motion.div
        className="grid h-24 w-36 shrink-0 place-items-center rounded-2xl text-[0.875rem] font-medium text-white"
        animate={{ backgroundColor: swatches[picked].value }}
        transition={reduced ? { duration: 0 } : { duration: 0.45, ease: easeOutExpo }}
      >
        Version {picked + 1}
      </motion.div>

      <fieldset className="flex items-center gap-2.5">
        <legend className="mb-2.5 text-[0.8125rem] text-ink-3">
          Try another direction
        </legend>
        {swatches.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setPicked(i)}
            aria-label={s.name}
            aria-pressed={picked === i}
            className={`size-9 rounded-[0.6rem] transition-transform duration-300 hover:scale-110 ${
              picked === i ? "ring-2 ring-ink ring-offset-2 ring-offset-paper-2" : ""
            }`}
            style={{ background: s.value }}
          />
        ))}
      </fieldset>
    </div>
  );
}

export function Values() {
  return (
    <section
      id="why-us"
      className="scroll-mt-24 py-24 md:py-36 lg:py-44"
      aria-labelledby="values-title"
    >
      <div className="container-mark">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-3">
            <SectionLabel index="05">Why us</SectionLabel>
          </Reveal>
          <div className="lg:col-span-9">
            <h2
              id="values-title"
              className="font-display text-[clamp(2.75rem,6.4vw,6.5rem)] font-extrabold leading-[0.78] tracking-[-0.05em]"
            >
              <Reveal as="span" className="relative block">
                Less agency drama.
              </Reveal>
              <Reveal
                as="span"
                delay={0.08}
                className="stack-cut relative z-10 block text-mark"
              >
                More good work.
              </Reveal>
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2 lg:gap-5">
          <Card index="01" title="No surprise invoices." visual={<InvoiceVisual />}>
            The price we agree on is the price you pay. Clear scope. Transparent
            pricing. No mysterious fees appearing halfway through the project.
          </Card>
          <Card
            index="02"
            title="Made for you. Not recycled."
            visual={<TemplatesVisual />}
            blue
            delay={0.06}
          >
            Your product deserves its own identity. Every experience is designed
            around your business, users, and goals — not a template with your
            logo dropped on top.
          </Card>
          <Card index="03" title="We listen before we design." visual={<FigmaCanWait />}>
            We start by understanding your idea, requirements, users, and
            business before touching the pixels. A little planning saves a lot
            of painful redesigning later.
          </Card>
          <Card
            index="04"
            title="Yes, you can change your mind."
            visual={<DirectionPicker />}
            delay={0.06}
          >
            Feedback is part of the process. The goal isn&rsquo;t simply getting
            screens approved — it&rsquo;s delivering something you&rsquo;re
            genuinely happy to launch.
          </Card>
        </div>
      </div>
    </section>
  );
}
