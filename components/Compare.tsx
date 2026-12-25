"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef, type ReactNode } from "react";
import { easeOutExpo } from "@/lib/motion";
import { MarkButton } from "./ui/Button";
import { ArrowUpRight } from "./ui/Marks";

/**
 * "Can't AI just do it?" — the question every owner is already asking.
 *
 * The question fills a blue screen and holds there. A white sheet then comes
 * up over it at an angle and straightens as it lands, carrying the six worries
 * behind that question: each with what happens on your own with AI, and what
 * happens with us.
 */
type IconName = "time" | "cost" | "customers" | "same" | "owner" | "journey";

const worries: { icon: IconName; topic: string; q: string; ai: string; us: string }[] = [
  {
    icon: "time",
    topic: "Your time",
    q: "Will it eat my time?",
    ai: "You become the designer. Evenings go to prompting, comparing and redoing until it looks okay.",
    us: "A few calls with us, then you get back to running your business.",
  },
  {
    icon: "cost",
    topic: "Your budget",
    q: "What will it really cost?",
    ai: "Subscriptions, credits and paid tools that quietly keep adding up.",
    us: "Roughly the same budget, agreed before we start. No surprise invoices.",
  },
  {
    icon: "customers",
    topic: "Your customers",
    q: "Will they actually use it?",
    ai: "It works from a prompt. It has never met your users, your market or your goals.",
    us: "We start with your business and your users, and shape every step around them.",
  },
  {
    icon: "same",
    topic: "Your brand",
    q: "Will it look like everyone else’s?",
    ai: "The same layouts everyone else is generating right now.",
    us: "Designed around your product, your brand and your people. Never a template.",
  },
  {
    icon: "owner",
    topic: "Your safety net",
    q: "Who’s responsible if it fails?",
    ai: "Nobody. It lands back on your to-do list.",
    us: "We commit to your project and own it to launch. It never becomes another task for you.",
  },
  {
    icon: "journey",
    topic: "Your product",
    q: "Does the whole journey hold together?",
    ai: "Results change with every run, and nothing checks that one screen leads to the next.",
    us: "Every screen is designed with intent, and every journey thought through end to end.",
  },
];

/* ------------------------------------------------------------------
   Outline icons. Each draws itself in when its row arrives, then keeps
   one part moving for as long as it's on screen.
   ------------------------------------------------------------------ */

function WorryIcon({ name, className }: { name: IconName; className: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const onScreen = useInView(ref);
  const reduced = useReducedMotion();
  const live = onScreen && !reduced;

  /** A stroke that draws in, `i` steps after the first. */
  const draw = (i = 0) => ({
    initial: { pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 },
    animate: seen ? { pathLength: 1, opacity: 1 } : undefined,
    transition: { duration: 0.9, ease: easeOutExpo, delay: 0.12 * i },
  });
  // The moving part of each icon is a CSS loop (see globals.css), running
  // only while the icon is on screen.
  const run = { animationPlayState: live ? "running" : "paused" } as const;
  // Parts that only exist to move fade in once the outline has drawn.
  const shown = { opacity: seen || reduced ? 1 : 0, transition: "opacity 0.6s 0.3s" };

  const art: Record<IconName, ReactNode> = {
    // A clock whose hands keep going round its centre.
    time: (
      <>
        <motion.circle cx="16" cy="16" r="11.25" {...draw()} />
        <g className="clock-hand [--turn:40s]" style={run}>
          <motion.path d="M16 16l4.25 2.4" {...draw(1)} />
        </g>
        <g className="clock-hand [--turn:3.4s]" style={run}>
          <motion.path d="M16 16V8.5" {...draw(2)} />
        </g>
        <circle cx="16" cy="16" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
    // A wallet; notes keep sliding out of it, one after the other.
    cost: (
      <>
        <g style={shown}>
          <g className="ico-note" style={run}>
            <g transform="rotate(-9 12.5 9)">
              <rect x="7.5" y="4.75" width="10" height="9" rx="1.5" fill="var(--icon-bg)" />
              <circle cx="12.5" cy="8.4" r="1.35" />
            </g>
          </g>
          <g className="ico-note [animation-delay:-1.3s]" style={run}>
            <g transform="rotate(8 19 9)">
              <rect x="14" y="4.75" width="10" height="9" rx="1.5" fill="var(--icon-bg)" />
              <circle cx="19" cy="8.4" r="1.35" />
            </g>
          </g>
        </g>
        <motion.rect x="4.5" y="11" width="23" height="15.5" rx="3" fill="var(--icon-bg)" {...draw()} />
        <motion.path d="M27.5 16.25h-4.75a2.5 2.5 0 0 0 0 5h4.75" strokeLinejoin="round" {...draw(1)} />
        <circle cx="22.9" cy="18.75" r="0.9" fill="currentColor" stroke="none" style={shown} />
      </>
    ),
    // Two people; they nod in turn.
    customers: (
      <>
        <motion.path d="M3.75 26.5c0-4.56 3.69-8.25 8.25-8.25s8.25 3.69 8.25 8.25" {...draw(1)} />
        <g className="ico-bob" style={run}>
          <motion.circle cx="12" cy="10.5" r="4.25" {...draw()} />
        </g>
        <g className="ico-bob [animation-delay:-0.8s]" style={run}>
          <motion.circle cx="22.5" cy="11.5" r="3.25" {...draw(2)} />
        </g>
        <motion.path d="M23.5 18.4c2.83.72 4.75 3.2 4.75 6.35" {...draw(3)} />
      </>
    ),
    // One sheet, and its copy sliding out from behind.
    same: (
      <>
        <g className="ico-copy" style={run}>
          <motion.path d="M11 11h13.25v13.25H11z" strokeLinejoin="round" {...draw(1)} />
        </g>
        <motion.path d="M6.25 6.25H19.5V19.5H6.25z" strokeLinejoin="round" fill="var(--icon-bg)" {...draw()} />
        <motion.path d="M10 11h5.75M10 14.75h3.5" {...draw(2)} />
      </>
    ),
    // A shield whose tick keeps being signed off.
    owner: (
      <>
        <motion.path
          d="M16 4.25l9.75 3.5v7.5c0 6-4 10.5-9.75 12.5-5.75-2-9.75-6.5-9.75-12.5v-7.5z"
          strokeLinejoin="round"
          {...draw()}
        />
        <g style={shown}>
          <path
            d="M11.5 16l3.2 3.2 5.9-6.4"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            className="ico-tick"
            style={run}
          />
        </g>
      </>
    ),
    // A route from start to finish, with the line flowing along it.
    journey: (
      <>
        <motion.circle cx="7.25" cy="24.25" r="3" {...draw()} />
        <motion.circle cx="24.75" cy="7.75" r="3" {...draw(2)} />
        <path
          d="M10.25 24.25h5a5 5 0 0 0 5-5v-6.5a5 5 0 0 1 1.9-3.9"
          strokeDasharray="3 3"
          className="dash-flow"
          style={{ ...shown, ...run }}
        />
        {/* …and a dot that makes the whole trip, again and again. */}
        {live && (
          <circle r="1.7" fill="currentColor" stroke="none">
            <animateMotion
              dur="2.6s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;1"
              keySplines="0.45 0 0.55 1"
              path="M10.25 24.25h5a5 5 0 0 0 5-5v-6.5a5 5 0 0 1 1.9-3.9"
            />
          </circle>
        )}
      </>
    ),
  };

  return (
    <svg
      ref={ref}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
    >
      {art[name]}
    </svg>
  );
}

function Cross() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1 size-4 shrink-0 text-ink-3">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 size-5 shrink-0">
      <circle cx="10" cy="10" r="10" fill="#16a34a" />
      <path
        d="M5.9 10.3l2.8 2.8 5.4-5.9"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** One worry: the question, its icon, and the two honest answers. */
function Row({ worry }: { worry: (typeof worries)[number] }) {
  const reduced = useReducedMotion();
  return (
    <motion.li
      // Each row arrives narrow and faint, and opens out to the full width.
      initial={reduced ? false : { opacity: 0, scale: 0.9, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: easeOutExpo }}
      className="grid origin-top gap-x-8 gap-y-6 border-t border-line-strong py-8 md:grid-cols-12 md:py-10"
    >
      <div className="md:col-span-6 lg:col-span-4">
        <span className="mb-5 grid size-[4.5rem] place-items-center rounded-mark bg-mark-tint text-mark [--icon-bg:var(--color-mark-tint)] md:size-24 lg:hidden">
          <WorryIcon name={worry.icon} className="size-11 md:size-14" />
        </span>
        <p className="text-[0.875rem] text-ink-3">{worry.topic}</p>
        <h3 className="mt-1.5 max-w-[24ch] text-balance font-display text-[clamp(1.375rem,2vw,1.75rem)] font-semibold leading-[1.12] tracking-[-0.02em]">
          {worry.q}
        </h3>
      </div>

      <div className="hidden text-mark lg:col-span-2 lg:grid lg:place-items-center">
        <span className="grid size-28 place-items-center rounded-mark bg-mark-tint [--icon-bg:var(--color-mark-tint)]">
          <WorryIcon name={worry.icon} className="size-16" />
        </span>
      </div>

      <dl className="grid gap-5 sm:grid-cols-2 md:col-span-6 md:grid-cols-1 lg:col-span-6 lg:grid-cols-2 lg:gap-8">
        <div>
          <dt className="text-[0.8125rem] font-semibold text-ink-3">On your own with AI</dt>
          <dd className="mt-2 flex gap-2.5 text-[0.9375rem] leading-[1.55] text-ink-2">
            <Cross />
            {worry.ai}
          </dd>
        </div>
        <div>
          <dt className="text-[0.8125rem] font-semibold text-mark">With The Mark</dt>
          <dd className="mt-2 flex gap-2.5 text-[0.9375rem] font-medium leading-[1.55] text-ink">
            <Check />
            {worry.us}
          </dd>
        </div>
      </dl>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ */

/**
 * The question, a word at a time: each one tumbles up out of a blur from its
 * own side, overshoots a touch and settles, so the line is said rather than
 * shown. Screen readers get the sentence as one string.
 */
function Question({ text, live, still }: { text: string; live: boolean; still: boolean }) {
  const words = text.split(" ");
  const away = (i: number) => ({
    opacity: 0,
    y: "65%",
    rotate: i % 2 ? 10 : -10,
    scale: 0.62,
    filter: "blur(16px)",
  });
  const landed = { opacity: 1, y: "0%", rotate: 0, scale: 1, filter: "blur(0px)" };

  return (
    <h2
      id="compare-title"
      aria-label={text}
      // Phones: set wider and larger so the question fills the screen.
      className="display-condensed max-w-[8ch] text-[23.5vw] font-black! leading-[0.84] max-md:[font-variation-settings:'wdth'_80]! md:text-[clamp(4.5rem,17.5vw,19rem)]"
    >
      {words.map((word, i) => {
        const delay = 0.08 + i * 0.13;
        return (
          <span key={i} aria-hidden="true">
            <motion.span
              initial={still ? false : away(i)}
              animate={live || still ? landed : away(i)}
              transition={{
                default: { type: "spring", stiffness: 150, damping: 14, mass: 0.9, delay },
                opacity: { duration: 0.3, delay },
                filter: { duration: 0.55, ease: "easeOut", delay },
              }}
              className="inline-block origin-bottom whitespace-nowrap will-change-transform"
            >
              {word}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </h2>
  );
}

export function Compare() {
  const sheetRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  // The question is asked once the blue screen has mostly arrived.
  const asked = useInView(stageRef, { once: true, amount: 0.55 });

  // 0 → the sheet is just coming into view, tilted; 1 → it has landed, square.
  const { scrollYProgress } = useScroll({ target: sheetRef, offset: ["start end", "start 0.22"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  // The question steps back a little as the sheet covers it.
  const settle = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <section
      id="compare"
      data-nav="blue"
      className="relative isolate overflow-x-clip bg-mark pb-3 text-paper md:pb-5"
      aria-labelledby="compare-title"
    >
      {/* ---------- the question: holds while the sheet comes over it ---------- */}
      <div ref={stageRef} className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <motion.div
          style={reduced ? undefined : { scale: settle }}
          className="container-mark flex flex-1 flex-col items-center justify-center pt-[var(--nav-h)] text-center"
        >
          <Question text="Can’t AI just do it?" live={asked} still={!!reduced} />
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={asked || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, ease: easeOutExpo, delay: reduced ? 0 : 0.95 }}
            className="mx-auto mt-8 max-w-[36ch] text-base leading-[1.55] text-paper/85 md:mt-10 md:text-xl"
          >
            It can make screens in minutes. Here&rsquo;s what it leaves on your plate.
          </motion.p>
        </motion.div>
      </div>

      {/* ---------- the sheet ---------- */}
      <motion.div
        ref={sheetRef}
        style={reduced ? undefined : { rotate, scale }}
        data-nav="light"
        className="relative z-10 mx-3 mt-[12svh] origin-top rounded-mark-lg bg-paper text-ink shadow-[0_-30px_80px_-30px_rgba(11,13,31,0.45)] will-change-transform md:mx-5"
      >
        <div className="mx-auto max-w-[84rem] px-5 pb-10 pt-8 md:px-12 md:pb-16 md:pt-12">
          <div className="flex items-baseline justify-between gap-6 pb-8 md:pb-12">
            <p className="text-[0.9375rem] font-medium">Six things owners ask us</p>
            <p className="hidden text-[0.9375rem] text-ink-3 sm:block">Same budget, two very different jobs</p>
          </div>

          <ul className="border-b border-line-strong">
            {worries.map((w) => (
              <Row key={w.q} worry={w} />
            ))}
          </ul>

          <div className="flex flex-col items-center justify-between gap-7 pt-10 text-center md:flex-row md:gap-10 md:pt-14 md:text-left">
            <p className="display-condensed text-[clamp(1.875rem,4vw,3.5rem)]">
              Same budget.
              <br />
              None of the homework.
            </p>
            <MarkButton href="#lets-talk" size="lg" className="shrink-0">
              Book a 30-min call
              <ArrowUpRight className="size-4" />
            </MarkButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
