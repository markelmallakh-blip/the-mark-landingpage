"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  type Easing,
  type TargetAndTransition,
  type Transition,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The four looping drawings in "Why us". Each one tells its promise in a few
 * seconds, then starts again. They only run while on screen, and hold their
 * finished frame for anyone who has asked for less motion.
 */
const INK = "#0b0d1f";
const MARK = "#2732fa";
const TINT = "#eceeff";
const SOFT = "#9ba1ff";
const VIOLET = "#6d74ff";
const GREEN = "#16a34a";
const HAIR = "rgba(11,13,31,0.16)";

const svgCls = "h-auto w-full max-w-[28rem] overflow-visible";

/** Soft in, soft out: for anything that travels. */
const glide: Easing = [0.65, 0, 0.35, 1];
/** Quick away, long gentle landing. */
const land: Easing = [0.22, 1, 0.36, 1];

function useLive() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();
  return { ref, live: inView && !reduced };
}

/** Loop through `frames` while live; otherwise sit on the finished frame. */
function play(
  live: boolean,
  frames: TargetAndTransition,
  rest: TargetAndTransition,
  times: number[],
  duration: number,
  ease: Easing | Easing[] = "easeInOut"
) {
  const transition: Transition = live
    ? { duration, times, ease, repeat: Infinity }
    : { duration: 0.3 };
  return { initial: false as const, animate: live ? frames : rest, transition };
}

/* ------------------------------------------------------------------ */
/* 1. Fixed price: an invoice is issued, and it's exactly as agreed.   */
/* ------------------------------------------------------------------ */

export function InvoiceArt() {
  const { ref, live } = useLive();
  const D = 7;

  return (
    <svg ref={ref} viewBox="0 0 360 240" className={svgCls} fill="none">
      <defs>
        <clipPath id="art-invoice-slot">
          <rect x="0" y="24" width="360" height="260" />
        </clipPath>
      </defs>

      <g clipPath="url(#art-invoice-slot)">
        {/* The sheet feeds out of the slot, waits, then drops away. */}
        <motion.g
          {...play(
            live,
            { y: [-212, -212, 0, 0, 34], opacity: [1, 1, 1, 1, 0] },
            { y: 0, opacity: 1 },
            [0, 0.05, 0.32, 0.86, 1],
            D,
            ["linear", land, "linear", glide]
          )}
          style={{ filter: "drop-shadow(0 12px 14px rgba(11,13,31,0.13))" }}
        >
          <rect x="100" y="28" width="160" height="196" rx="7" fill="#fff" stroke={HAIR} />

          <rect x="114" y="43" width="13" height="13" rx="3" fill={MARK} />
          <text x="134" y="55" fontSize="15" fill={INK} className="display-condensed">
            Invoice
          </text>
          <text x="246" y="54" fontSize="9" textAnchor="end" fill="#6e7189">
            #024
          </text>
          <path d="M114 68h132" stroke="rgba(11,13,31,0.1)" />

          {/* The line that matters: nothing extra was added. */}
          <motion.rect
            x="108"
            y="118"
            width="144"
            height="22"
            rx="4"
            fill={TINT}
            {...play(live, { opacity: [0, 0, 1, 1] }, { opacity: 1 }, [0, 0.34, 0.44, 1], D)}
          />

          <g fontSize="10.5" fill="#3a3d55">
            <text x="114" y="91">Design</text>
            <text x="114" y="112">Development</text>
            <text x="114" y="133">Surprises</text>
          </g>
          <rect x="216" y="84" width="30" height="5" rx="2.5" fill="rgba(11,13,31,0.16)" />
          <rect x="222" y="105" width="24" height="5" rx="2.5" fill="rgba(11,13,31,0.16)" />
          <text x="246" y="133.5" fontSize="12.5" fontWeight="700" textAnchor="end" fill={MARK}>
            0
          </text>

          <path d="M114 153h132" stroke="rgba(11,13,31,0.22)" strokeDasharray="3 3" />
          <text x="114" y="176" fontSize="12.5" fontWeight="700" fill={INK}>
            Total
          </text>
          <text x="246" y="176" fontSize="12.5" fontWeight="700" textAnchor="end" fill={MARK}>
            As agreed
          </text>
          <text x="114" y="208" fontSize="9" fill="#6e7189">
            Thank you
          </text>

          {/* Solid green tick, stamped on once the sheet has landed. */}
          <motion.g
            {...play(
              live,
              { scale: [0, 0, 1.14, 1, 1] },
              { scale: 1 },
              [0, 0.46, 0.54, 0.6, 1],
              D
            )}
          >
            <circle cx="250" cy="208" r="22" fill={GREEN} stroke="#fff" strokeWidth="3" />
          </motion.g>
          <motion.path
            d="M240 208.5l7 7 13-14"
            stroke="#fff"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...play(
              live,
              { pathLength: [0, 0, 1, 1], opacity: [0, 0, 1, 1] },
              { pathLength: 1, opacity: 1 },
              [0, 0.54, 0.65, 1],
              D
            )}
          />
        </motion.g>
      </g>

      {/* The slot it comes out of. */}
      <rect x="82" y="15" width="196" height="13" rx="6.5" fill={INK} />
      <rect x="96" y="20.5" width="168" height="2.5" rx="1.25" fill="rgba(255,255,255,0.28)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Made for you: three copies of one template, each made its own.   */
/* ------------------------------------------------------------------ */

function Screen({
  x,
  at,
  live,
  duration,
  children,
}: {
  x: number;
  /** Point in the loop (0 to 1) when the pointer changes this screen. */
  at: number;
  live: boolean;
  duration: number;
  children: ReactNode;
}) {
  const swap = [0, at, at + 0.09, 0.88, 1];
  return (
    <motion.g
      {...play(
        live,
        { scale: [1, 1, 1.04, 1, 1] },
        { scale: 1 },
        [0, at, at + 0.06, at + 0.16, 1],
        duration
      )}
    >
      <g transform={`translate(${x} 52)`}>
        <rect width="88" height="132" rx="7" fill="#fff" stroke={HAIR} />

        {/* The template every copy starts as. */}
        <motion.g {...play(live, { opacity: [1, 1, 0, 0, 1] }, { opacity: 0 }, swap, duration)}>
          <circle cx="11" cy="11" r="2" fill="rgba(11,13,31,0.2)" />
          <circle cx="18" cy="11" r="2" fill="rgba(11,13,31,0.2)" />
          <rect x="8" y="21" width="72" height="36" rx="3" fill="rgba(11,13,31,0.1)" />
          <rect x="8" y="66" width="50" height="5" rx="2.5" fill="rgba(11,13,31,0.22)" />
          <rect x="8" y="77" width="36" height="5" rx="2.5" fill="rgba(11,13,31,0.12)" />
          <rect x="8" y="92" width="33" height="32" rx="3" fill="rgba(11,13,31,0.07)" />
          <rect x="47" y="92" width="33" height="32" rx="3" fill="rgba(11,13,31,0.07)" />
        </motion.g>

        {/* What it becomes. */}
        <motion.g {...play(live, { opacity: [0, 0, 1, 1, 0] }, { opacity: 1 }, swap, duration)}>
          {children}
        </motion.g>

        <motion.rect
          width="88"
          height="132"
          rx="7"
          stroke={MARK}
          strokeWidth="2"
          {...play(
            live,
            { opacity: [0, 0, 1, 1, 0, 0] },
            { opacity: 0 },
            [0, at - 0.05, at, at + 0.12, at + 0.2, 1],
            duration
          )}
        />
      </g>
    </motion.g>
  );
}

export function MadeArt() {
  const { ref, live } = useLive();
  const D = 8.5;
  const stops = [0.17, 0.38, 0.59];
  const clicks: [number, number][] = [
    [86, 126],
    [184, 114],
    [282, 128],
  ];

  return (
    <svg ref={ref} viewBox="0 0 360 240" className={svgCls} fill="none">
      {/* A shop front. */}
      <Screen x={38} at={stops[0]} live={live} duration={D}>
        <rect x="5" y="5" width="78" height="54" rx="4" fill={MARK} />
        <circle cx="25" cy="32" r="10" fill="#fff" />
        <rect x="42" y="26" width="30" height="5" rx="2.5" fill="rgba(255,255,255,0.75)" />
        <rect x="42" y="36" width="20" height="4" rx="2" fill="rgba(255,255,255,0.45)" />
        <rect x="8" y="70" width="58" height="7" rx="3.5" fill={INK} />
        <rect x="8" y="84" width="40" height="5" rx="2.5" fill="rgba(11,13,31,0.25)" />
        <rect x="8" y="103" width="46" height="18" rx="9" fill={MARK} />
      </Screen>

      {/* A dashboard. */}
      <Screen x={136} at={stops[1]} live={live} duration={D}>
        <rect x="5" y="5" width="22" height="122" rx="4" fill={INK} />
        <circle cx="16" cy="17" r="4" fill={VIOLET} />
        <rect x="10" y="30" width="12" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
        <rect x="10" y="38" width="12" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
        <rect x="10" y="46" width="12" height="3" rx="1.5" fill="rgba(255,255,255,0.4)" />
        <rect x="33" y="8" width="22" height="22" rx="3" fill={TINT} />
        <rect x="59" y="8" width="22" height="22" rx="3" fill={MARK} />
        <rect x="33" y="38" width="34" height="5" rx="2.5" fill={INK} />
        {[22, 36, 28, 48, 34].map((h, i) => (
          <rect
            key={i}
            x={34 + i * 10}
            y={122 - h}
            width="6"
            height={h}
            rx="2"
            fill={i === 3 ? MARK : SOFT}
          />
        ))}
      </Screen>

      {/* A profile. */}
      <Screen x={234} at={stops[2]} live={live} duration={D}>
        <rect x="5" y="5" width="78" height="40" rx="4" fill={TINT} />
        <circle cx="44" cy="45" r="14" fill={VIOLET} stroke="#fff" strokeWidth="3" />
        <rect x="22" y="69" width="44" height="7" rx="3.5" fill={INK} />
        <rect x="28" y="83" width="32" height="5" rx="2.5" fill="rgba(11,13,31,0.25)" />
        <rect x="10" y="103" width="68" height="18" rx="4" fill={INK} />
      </Screen>

      {clicks.map(([cx, cy], i) => (
        <motion.circle
          key={i}
          cx={cx}
          cy={cy}
          stroke={MARK}
          strokeWidth="2"
          {...play(
            live,
            { r: [3, 3, 20, 20], opacity: [0, 0.7, 0, 0] },
            { r: 3, opacity: 0 },
            [0, stops[i], stops[i] + 0.12, 1],
            D,
            "easeOut"
          )}
        />
      ))}

      {/* The pointer, going from one copy to the next. */}
      <motion.g
        {...play(
          live,
          {
            x: [14, 86, 86, 184, 184, 282, 282, 350, 350],
            y: [222, 126, 126, 114, 114, 128, 128, 214, 214],
            opacity: [0, 1, 1, 1, 1, 1, 1, 0, 0],
          },
          { x: 350, y: 214, opacity: 0 },
          [0, 0.14, 0.22, 0.35, 0.43, 0.56, 0.64, 0.78, 1],
          D,
          glide
        )}
      >
        <path
          d="M0 0v17l4.6-4.2 3.1 7.2 3-1.3-3.1-7 6.2-.4z"
          fill={INK}
          stroke="#fff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Plan first: the plan is drawn, then one tap turns it into a      */
/*    finished screen.                                                 */
/* ------------------------------------------------------------------ */

const star =
  "M0-8C.9-2.3 2.3-.9 8 0 2.3.9.9 2.3 0 8-.9 2.3-2.3.9-8 0-2.3-.9-.9-2.3 0-8Z";

export function PlanArt() {
  const { ref, live } = useLive();
  const D = 8.5;
  const TAP: [number, number] = [154, 184];

  /** Draw a line in between two points of the loop. */
  const draw = (from: number, to: number) =>
    play(
      live,
      { pathLength: [0, 0, 1, 1], opacity: [0, 1, 1, 1] },
      { pathLength: 1, opacity: 1 },
      [0, from, to, 1],
      D
    );

  const wire = {
    stroke: "rgba(11,13,31,0.5)",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  const sparkles: [number, number, number, number][] = [
    [92, 150, 0, 1],
    [270, 112, 0.03, 0.8],
    [264, 200, 0.06, 0.6],
    [98, 70, 0.08, 0.7],
  ];

  return (
    <svg ref={ref} viewBox="0 0 360 240" className={svgCls} fill="none">
      <defs>
        <clipPath id="art-plan-reveal">
          <motion.circle
            cx={TAP[0]}
            cy={TAP[1]}
            {...play(live, { r: [0, 0, 196, 196] }, { r: 196 }, [0, 0.5, 0.66, 1], D, land)}
          />
        </clipPath>
        <clipPath id="art-plan-photo">
          <rect x="122" y="38" width="116" height="64" rx="5" />
        </clipPath>
      </defs>

      {/* The plan: a wireframe, drawn line by line. */}
      <rect x="110" y="24" width="140" height="192" rx="9" fill="#fff" />
      <g {...wire}>
        <motion.rect x="110" y="24" width="140" height="192" rx="9" {...draw(0.01, 0.12)} />
        <motion.rect x="122" y="38" width="116" height="64" rx="5" {...draw(0.1, 0.19)} />
        <motion.path d="M122 38l116 64M238 38l-116 64" {...draw(0.17, 0.25)} />
        <motion.path d="M122 119h92" {...draw(0.24, 0.28)} />
        <motion.path d="M122 134h68" {...draw(0.27, 0.31)} />
        <motion.rect x="122" y="170" width="64" height="24" rx="6" {...draw(0.3, 0.36)} />
        <motion.rect x="192" y="170" width="46" height="24" rx="6" {...draw(0.34, 0.39)} />
      </g>

      {/* The finished screen, spreading out from the tap. */}
      <motion.g
        clipPath="url(#art-plan-reveal)"
        {...play(live, { opacity: [1, 1, 0] }, { opacity: 1 }, [0, 0.9, 1], D)}
      >
        <rect x="110" y="24" width="140" height="192" rx="9" fill="#fff" stroke={HAIR} />
        <g clipPath="url(#art-plan-photo)">
          <rect x="122" y="38" width="116" height="64" fill={MARK} />
          <path d="M122 102l34-36 24 24 16-13 42 25z" fill={VIOLET} />
          <circle cx="216" cy="56" r="8" fill="#fff" />
        </g>
        <rect x="122" y="114" width="92" height="10" rx="3" fill={INK} />
        <rect x="122" y="131" width="68" height="6" rx="3" fill="rgba(11,13,31,0.25)" />
        <rect x="122" y="147" width="30" height="12" rx="6" fill={TINT} />
        <rect x="156" y="147" width="38" height="12" rx="6" fill={TINT} />
        <rect x="122" y="170" width="64" height="24" rx="6" fill={MARK} />
        <rect x="138" y="180" width="32" height="4" rx="2" fill="#fff" />
        <rect x="192.75" y="170.75" width="44.5" height="22.5" rx="5.5" stroke="rgba(11,13,31,0.22)" strokeWidth="1.5" />
      </motion.g>

      {/* The plan fades with the screen, so the loop starts on a clean sheet. */}
      <motion.rect
        x="100"
        y="14"
        width="160"
        height="212"
        className="fill-paper-2"
        {...play(live, { opacity: [0, 0, 1, 1] }, { opacity: 0 }, [0, 0.88, 0.995, 1], D)}
      />

      <motion.circle
        cx={TAP[0]}
        cy={TAP[1]}
        stroke="#fff"
        strokeWidth="2.5"
        {...play(
          live,
          { r: [4, 4, 30, 30], opacity: [0, 0.9, 0, 0] },
          { r: 4, opacity: 0 },
          [0, 0.5, 0.6, 1],
          D,
          "easeOut"
        )}
      />

      {sparkles.map(([x, y, delay, size], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${size})`}>
          <motion.path
            d={star}
            fill={i % 2 ? VIOLET : MARK}
            {...play(
              live,
              { scale: [0, 0, 1.25, 0, 0], rotate: [0, 0, 45, 90, 90] },
              { scale: 0 },
              [0, 0.5 + delay, 0.57 + delay, 0.7 + delay, 1],
              D
            )}
          />
        </g>
      ))}

      {/* The finger. */}
      <motion.g
        {...play(
          live,
          {
            x: [262, 262, TAP[0], TAP[0], TAP[0], 262, 262],
            y: [252, 252, TAP[1], TAP[1] + 5, TAP[1], 252, 252],
            opacity: [0, 0, 1, 1, 1, 0, 0],
          },
          { x: 262, y: 252, opacity: 0 },
          [0, 0.36, 0.47, 0.5, 0.55, 0.7, 1],
          D,
          glide
        )}
      >
        <g transform="rotate(-16) scale(1.2)">
          <path
            d="M-5 5a5 5 0 0 1 10 0V20H14a7 7 0 0 1 7 7V36a10 10 0 0 1-10 10H2C-3 46-6 43-8 40L-13 31a3.5 3.5 0 0 1 6-3.6L-5 30Z"
            fill="#fff"
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M5 21v7M11 21v6M16.5 22v5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </motion.g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Open to change: the same screen in three styles, reshuffled.     */
/* ------------------------------------------------------------------ */

const versions = [
  {
    name: "v1",
    bg: "#fff",
    edge: HAIR,
    block: TINT,
    dot: MARK,
    text: INK,
    muted: "rgba(11,13,31,0.22)",
    button: MARK,
    label: "#fff",
    round: 11,
    chip: "#fff",
    chipText: INK,
  },
  {
    name: "v2",
    bg: MARK,
    edge: MARK,
    block: "rgba(255,255,255,0.2)",
    dot: "#fff",
    text: "#fff",
    muted: "rgba(255,255,255,0.5)",
    button: "#fff",
    label: MARK,
    round: 5,
    chip: "#fff",
    chipText: MARK,
  },
  {
    name: "v3",
    bg: INK,
    edge: INK,
    block: "#1d2150",
    dot: VIOLET,
    text: "#fff",
    muted: "rgba(255,255,255,0.35)",
    button: VIOLET,
    label: "#fff",
    round: 1,
    chip: "rgba(255,255,255,0.16)",
    chipText: "#fff",
  },
];

/** Where a card sits by depth: front, middle, back. In 360ths of the width. */
const slots = [
  { x: 84, y: 60, scale: 1, rotate: -3 },
  { x: 128, y: 45, scale: 0.92, rotate: 2 },
  { x: 168, y: 32, scale: 0.84, rotate: 7 },
];
/** Pulled clear of the pile, on its way round to the back. */
const away = { x: -6, y: 82, scale: 0.96, rotate: -11 };

const PULL_MS = 650;
const SETTLE_MS = 950;
const REST_MS = 1300;

export function VersionsArt() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -8% 0px" });
  const reduced = useReducedMotion();
  const live = inView && !reduced;

  // order[0] is the card in front.
  const [order, setOrder] = useState([0, 1, 2]);
  // rest → the front card pulls clear → it tucks in behind as the others
  // step forward → rest.
  const [phase, setPhase] = useState<"rest" | "leaving" | "settling">("rest");

  useEffect(() => {
    if (phase === "rest" && !live) return;
    const next = () => {
      if (phase === "rest") setPhase("leaving");
      else if (phase === "leaving") {
        // Clear of the others now, so it can drop behind them unseen.
        setOrder((o) => [...o.slice(1), o[0]]);
        setPhase("settling");
      } else setPhase("rest");
    };
    const wait = phase === "rest" ? REST_MS : phase === "leaving" ? PULL_MS : SETTLE_MS;
    const timer = setTimeout(next, wait);
    return () => clearTimeout(timer);
  }, [live, phase]);

  return (
    <div
      ref={ref}
      className="relative aspect-[3/2] w-full max-w-[28rem] [container-type:inline-size]"
    >
      {versions.map((v, id) => {
        const depth = order.indexOf(id);
        const pulling = phase === "leaving" && depth === 0;
        const p = pulling ? away : slots[depth];
        const u = (n: number) => `${(n / 3.6).toFixed(3)}cqw`;
        return (
          <svg
            key={v.name}
            viewBox="0 0 116 150"
            fill="none"
            className="absolute left-0 top-0 w-[32.222cqw] overflow-visible will-change-transform motion-reduce:transition-none"
            style={{
              zIndex: versions.length - depth,
              transform: `translate(${u(p.x)}, ${u(p.y)}) rotate(${p.rotate}deg) scale(${p.scale})`,
              transition: pulling
                ? `transform ${PULL_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`
                : `transform ${SETTLE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
              filter: "drop-shadow(0 10px 12px rgba(11,13,31,0.16))",
            }}
          >
            <rect width="116" height="150" rx="9" fill={v.bg} stroke={v.edge} />
            <rect x="10" y="10" width="96" height="52" rx={Math.min(v.round, 6)} fill={v.block} />
            <circle cx="30" cy="36" r="9" fill={v.dot} />
            <rect x="76" y="17" width="24" height="14" rx="7" fill={v.chip} />
            <text x="88" y="27.4" fontSize="9" fontWeight="700" textAnchor="middle" fill={v.chipText}>
              {v.name}
            </text>
            <rect x="10" y="74" width="72" height="9" rx="3" fill={v.text} />
            <rect x="10" y="90" width="52" height="6" rx="3" fill={v.muted} />
            <rect x="10" y="113" width="52" height="22" rx={v.round} fill={v.button} />
            <rect x="23" y="122" width="26" height="4" rx="2" fill={v.label} />
          </svg>
        );
      })}
    </div>
  );
}
