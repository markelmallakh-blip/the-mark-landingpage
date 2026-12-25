"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLayoutEffect, useRef } from "react";
import { Headline, Reveal } from "./ui/Reveal";
import { ArrowUpRight } from "./ui/Marks";
import { Dot } from "./ui/SectionHeader";
import { SectionLabel } from "./ui/SectionLabel";

/**
 * Services — the word itself, as big as the page allows, then everything we
 * do dealt out from behind the first row as you scroll: design and build,
 * for apps, shops and company sites.
 */
const services = [
  {
    name: "App design",
    tags: ["iOS", "Android", "Web apps", "Prototypes"],
    body: "Apps people learn in a minute. We map every flow, design each screen and let you tap through it before anything is built.",
  },
  {
    name: "Custom e-commerce",
    tags: ["Storefront", "Product pages", "Checkout", "Arabic & English"],
    body: "A shop built around how your customers buy: easy to browse, clear product pages and a checkout that doesn’t lose them.",
  },
  {
    name: "Corporate & portfolio websites",
    tags: ["Company sites", "Portfolios", "Landing pages"],
    body: "A site that says what you do in seconds, shows your best work, and makes the next step obvious.",
  },
  {
    name: "UX & product design",
    tags: ["Research", "User journeys", "Dashboards", "Design systems"],
    body: "For products with real complexity. We untangle the journey first, then design a system your team can keep building on.",
  },
  {
    name: "Development",
    tags: ["Front-end", "CMS", "Integrations", "Launch"],
    body: "We build what we design, so nothing gets lost in a handoff. Fast, responsive and ready to grow with you.",
  },
];

const process = [
  { step: "Listen", body: "Your idea, your users and your business." },
  { step: "Design", body: "Flows that make sense, then screens made for you." },
  { step: "Build", body: "Developed by the people who designed it." },
  {
    step: "Launch",
    body: "Tested, handed over, and tweaked until you’re happy.",
  },
];

/** How far each tucked row is tilted, per step behind the first one. */
const TILT_DEG = 5;

export function Services() {
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  // 0 → every row tucked behind the first; 1 → all rows dealt out in place.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 90%", "start 20%"],
  });

  return (
    <section
      id="services"
      className="relative isolate scroll-mt-24 overflow-x-clip py-24 md:py-32"
      aria-labelledby="services-title"
    >
      <div className="container-mark">
        {/* The giant word sits lower in its line box, so the sticker reaches
            further down to touch it. */}
        <SectionLabel className="-mb-[max(0.625rem,1.5vw)]!">What we do</SectionLabel>

        <Headline
          id="services-title"
          text="Services"
          end={<Dot />}
          className="display-condensed text-[clamp(4.75rem,21vw,21rem)] leading-[0.8]"
        />

        <Reveal
          delay={0.2}
          className="mt-8 grid gap-y-4 md:mt-10 lg:grid-cols-12 lg:gap-x-6"
        >
          <p className="max-w-[30ch] text-xl leading-[1.4] md:text-2xl lg:col-span-6">
            Design and development under one roof, from the first idea to launch
            day.
          </p>
          <p className="max-w-[44ch] text-base leading-[1.6] text-ink-2 md:text-[1.0625rem] lg:col-span-4 lg:col-start-9">
            One small team for the whole job, so what gets designed is what gets
            built.
          </p>
        </Reveal>
      </div>

      {/* The rows run past both edges of the page, so a tilted row never
          shows a corner or the row behind it. */}
      <ul ref={listRef} className="relative mt-14 md:mt-20">
        {services.map((sv, i) => (
          <ServiceRow
            key={sv.name}
            index={i}
            total={services.length}
            service={sv}
            progress={scrollYProgress}
            still={!!reduce}
          />
        ))}
      </ul>

      <div className="container-mark">
        <ol className="mt-16 grid grid-cols-1 border-t border-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal
              as="li"
              key={p.step}
              delay={i * 0.1}
              className="border-b border-line-strong py-8 sm:pr-8 lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-8"
            >
              <span className="text-[0.8125rem] font-semibold tabular-nums text-mark">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-[1.5rem] font-semibold leading-none tracking-[-0.02em]">
                {p.step}
              </h3>
              <p className="mt-3 max-w-[30ch] text-[0.9375rem] leading-[1.55] text-ink-2">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function ServiceRow({
  index,
  total,
  service,
  progress,
  still,
}: {
  index: number;
  total: number;
  service: (typeof services)[number];
  progress: MotionValue<number>;
  still: boolean;
}) {
  // Rows further down start a touch later, so they deal out one after another.
  const start = (index / total) * 0.25;
  const local = useTransform(progress, [start, 1], [0, 1], { clamp: true });
  const tucked = useTransform(local, (p) => (still ? 0 : 1 - p));

  // How far this row sits below the first one. Rows differ in height, so the
  // distance is measured rather than assumed: tucked, every row's top edge
  // lines up exactly with the first row's.
  const rowRef = useRef<HTMLLIElement>(null);
  const drop = useMotionValue(0);
  useLayoutEffect(() => {
    const el = rowRef.current;
    const list = el?.parentElement;
    if (!el || !list) return;
    const measure = () => drop.set(el.offsetTop);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [drop]);

  const y = useTransform([tucked, drop], ([t, d]: number[]) => -t * d);
  const rotate = useTransform(tucked, (t) => -t * index * TILT_DEG);
  const shade = useTransform(tucked, (t) => (index === 0 ? 0 : t * 0.07));

  return (
    <motion.li
      ref={rowRef}
      style={{ y, rotate, zIndex: total - index }}
      className="group relative -mx-[14vw] origin-top-right bg-paper px-[14vw] will-change-transform"
    >
      <div className="container-mark">
        <div className="grid grid-cols-[2.5rem_1fr] items-start gap-x-4 gap-y-4 border-t border-line-strong py-8 md:grid-cols-[3rem_minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)_3rem] md:items-center md:gap-x-6 md:py-10">
          <span className="text-[0.8125rem] font-semibold tabular-nums text-mark md:self-start md:pt-3">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="display-condensed text-[clamp(2rem,4vw,3.75rem)] transition-[transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-2 md:group-hover:text-mark">
            {service.name}
          </h3>
          <ul className="col-start-2 flex flex-wrap gap-2 md:col-start-auto">
            {service.tags.map((t) => (
              <li
                key={t}
                className="rounded-[0.375rem] border border-line-strong px-2.5 py-1 text-[0.8125rem] text-ink-2 transition-colors duration-300 group-hover:border-mark group-hover:text-mark"
              >
                {t}
              </li>
            ))}
          </ul>
          <p className="col-start-2 max-w-[38ch] text-[0.9375rem] leading-[1.55] text-ink-2 md:col-start-auto">
            {service.body}
          </p>
          <span
            aria-hidden="true"
            className="hidden size-12 place-items-center justify-self-end rounded-[0.5rem] border border-line-strong transition-colors duration-300 group-hover:border-mark group-hover:bg-mark group-hover:text-paper md:grid"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        {index === total - 1 && <div className="border-b border-line-strong" />}
      </div>
      {/* Shades the rows still tucked behind, so the stack reads as depth. */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: shade }}
        className="pointer-events-none absolute inset-0 bg-ink"
      />
    </motion.li>
  );
}
