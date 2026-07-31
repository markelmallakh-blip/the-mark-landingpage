"use client";

import {
  MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ============================================================
   Chaos → clarity.

   Every piece has two states: where it sits when the idea is still a mess,
   and where it lands once the product exists. One scroll-driven progress
   value moves between them, so the composition literally assembles itself.
   The cursor adds parallax that damps to zero as things snap into place —
   the finished product stops wobbling.
   ============================================================ */

type State = { x: number; y: number; r: number; s: number; o?: number };

type Piece = {
  id: string;
  /** % of canvas width. Positions are centre points, also in %. */
  w: number;
  /** % of canvas height. Omit for content-sized pieces. */
  h?: number;
  chaos: State;
  order: State;
  /** Parallax multiplier; 0 = pinned. */
  depth: number;
  /** Hidden below `sm` to keep the mobile composition calm. */
  desktopOnly?: boolean;
  node: ReactNode;
};

/* ---------- the visual vocabulary ---------- */

const Surface = ({
  children,
  className = "",
  pad = "p-2.5",
}: {
  children?: ReactNode;
  className?: string;
  pad?: string;
}) => (
  <div
    className={`h-full w-full rounded-xl border border-[rgba(34,41,42,0.12)] bg-white/85 shadow-[0_8px_24px_-16px_rgba(34,41,42,0.5)] backdrop-blur-[2px] ${pad} ${className}`}
  >
    {children}
  </div>
);

const Bar = ({ w = "100%", c = "rgba(34,41,42,0.14)", h = 6 }) => (
  <span
    className="block rounded-full"
    style={{ width: w, height: h, background: c }}
  />
);

const StickyNote = ({ children, tone }: { children: ReactNode; tone: string }) => (
  <div
    className="flex h-full w-full items-center justify-center rounded-[3px] p-2 text-center font-mono text-[clamp(8px,0.85vw,11px)] leading-tight text-ink shadow-[0_10px_20px_-14px_rgba(34,41,42,0.7)]"
    style={{ background: tone }}
  >
    {children}
  </div>
);

const CommentPin = ({ children }: { children: ReactNode }) => (
  <div className="flex h-full w-full items-center gap-2 rounded-full rounded-bl-[4px] bg-ink px-3 py-2 text-[clamp(8px,0.8vw,11px)] text-paper shadow-[0_10px_24px_-12px_rgba(34,41,42,0.9)]">
    <span className="grid size-4 shrink-0 place-items-center rounded-full bg-mark text-[8px] font-semibold text-white">
      1
    </span>
    <span className="truncate">{children}</span>
  </div>
);

const Squiggle = () => (
  <svg viewBox="0 0 120 60" className="h-auto w-full" aria-hidden="true">
    <path
      d="M4 46c14-38 30 20 44-4S78 4 96 16s18 26 20 30"
      fill="none"
      stroke="var(--color-mark)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeDasharray="3 7"
    />
    <path
      d="M108 40l8 6-9 4"
      fill="none"
      stroke="var(--color-mark)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const FlowNodes = () => (
  <svg viewBox="0 0 140 70" className="h-auto w-full" aria-hidden="true">
    <g stroke="rgba(34,41,42,0.3)" strokeWidth="1.5" fill="none">
      <path d="M34 20h22M34 50h22M84 35h20" />
      <path d="M56 20c8 0 8 15 14 15M56 50c8 0 8-15 14-15" />
    </g>
    <rect x="4" y="8" width="30" height="24" rx="5" fill="rgba(34,41,42,0.1)" />
    <rect x="4" y="38" width="30" height="24" rx="5" fill="rgba(34,41,42,0.1)" />
    <circle cx="76" cy="35" r="9" fill="var(--color-teal)" />
    <rect x="104" y="20" width="32" height="30" rx="6" fill="rgba(34,41,42,0.16)" />
  </svg>
);

/* ---------- the composition ---------- */

const pieces: Piece[] = [
  /* The product frame: invisible in the mess, solid once it exists. */
  {
    id: "frame",
    w: 74,
    h: 62,
    depth: 0.15,
    chaos: { x: 44, y: 52, r: -6, s: 0.82, o: 0 },
    order: { x: 43, y: 49, r: 0, s: 1, o: 1 },
    node: (
      <div className="h-full w-full rounded-2xl border border-[rgba(34,41,42,0.14)] bg-white/60 shadow-[0_30px_60px_-40px_rgba(34,41,42,0.6)]" />
    ),
  },
  {
    id: "topbar",
    w: 66,
    h: 7,
    depth: 0.5,
    chaos: { x: 26, y: 14, r: -14, s: 0.72 },
    order: { x: 43, y: 23, r: 0, s: 1 },
    node: (
      <Surface pad="px-3 py-2" className="flex items-center gap-2">
        <span className="size-2.5 rounded-[4px] bg-mark" />
        <Bar w="18%" h={5} />
        <span className="ml-auto flex gap-1.5">
          <Bar w="26px" h={5} />
          <Bar w="18px" h={5} />
          <Bar w="22px" h={5} c="var(--color-mark)" />
        </span>
      </Surface>
    ),
  },
  {
    id: "hero-block",
    w: 38,
    h: 25,
    depth: 0.75,
    chaos: { x: 74, y: 20, r: 11, s: 0.74 },
    order: { x: 29, y: 41, r: 0, s: 1 },
    node: (
      <Surface className="flex flex-col justify-between gap-2 p-3">
        <div className="space-y-1.5">
          <Bar w="86%" h={9} c="rgba(34,41,42,0.72)" />
          <Bar w="60%" h={9} c="rgba(34,41,42,0.72)" />
        </div>
        <div className="space-y-1">
          <Bar w="92%" h={4} />
          <Bar w="72%" h={4} />
        </div>
        <span className="mt-1 inline-flex h-5 w-[42%] items-center justify-center rounded-full bg-mark text-[8px] font-medium text-white">
          Get started
        </span>
      </Surface>
    ),
  },
  {
    id: "card-a",
    w: 18,
    h: 19,
    depth: 1,
    chaos: { x: 9, y: 76, r: -17, s: 0.92 },
    order: { x: 19, y: 66, r: 0, s: 1 },
    node: (
      <Surface className="flex flex-col gap-1.5">
        <span className="block h-1/2 w-full rounded-md bg-[rgba(43,178,174,0.85)]" />
        <Bar w="80%" h={4} />
        <Bar w="55%" h={4} />
      </Surface>
    ),
  },
  {
    id: "card-b",
    w: 18,
    h: 19,
    depth: 1.15,
    chaos: { x: 88, y: 82, r: 18, s: 0.88 },
    order: { x: 39, y: 66, r: 0, s: 1 },
    node: (
      <Surface className="flex flex-col gap-1.5">
        <span className="block h-1/2 w-full rounded-md bg-[rgba(238,123,162,0.9)]" />
        <Bar w="70%" h={4} />
        <Bar w="46%" h={4} />
      </Surface>
    ),
  },
  {
    id: "panel",
    w: 24,
    h: 40,
    depth: 0.65,
    chaos: { x: 7, y: 38, r: 13, s: 0.66 },
    order: { x: 64, y: 48, r: 0, s: 1 },
    node: (
      <Surface className="flex flex-col gap-2 p-3">
        <Bar w="55%" h={5} c="rgba(34,41,42,0.4)" />
        <span className="flex flex-1 items-end gap-1.5">
          <span className="w-full rounded-t-sm bg-[rgba(34,41,42,0.12)]" style={{ height: "42%" }} />
          <span className="w-full rounded-t-sm bg-[rgba(34,41,42,0.12)]" style={{ height: "68%" }} />
          <span className="w-full rounded-t-sm bg-mark" style={{ height: "92%" }} />
          <span className="w-full rounded-t-sm bg-[rgba(34,41,42,0.12)]" style={{ height: "55%" }} />
        </span>
        <Bar w="72%" h={4} />
      </Surface>
    ),
  },
  {
    id: "row",
    w: 24,
    h: 8,
    depth: 0.85,
    chaos: { x: 55, y: 96, r: -12, s: 0.78 },
    order: { x: 64, y: 73, r: 0, s: 1 },
    node: (
      <Surface pad="px-3 py-2" className="flex items-center gap-2">
        <span className="size-3 shrink-0 rounded-full bg-[rgba(43,178,174,0.9)]" />
        <Bar w="60%" h={4} />
        <span className="ml-auto size-3 shrink-0 rounded-full bg-[rgba(34,41,42,0.12)]" />
      </Surface>
    ),
  },
  {
    id: "mobile",
    w: 17,
    depth: 0.9,
    chaos: { x: 93, y: 30, r: 16, s: 0.72 },
    order: { x: 86, y: 58, r: -2, s: 1 },
    node: (
      <div className="aspect-[9/17] w-full rounded-[14px] border border-[rgba(34,41,42,0.16)] bg-white p-1.5 shadow-[0_24px_40px_-28px_rgba(34,41,42,0.85)]">
        <div className="flex h-full w-full flex-col gap-1.5 overflow-hidden rounded-[9px] bg-paper-2 p-1.5">
          <span className="mx-auto h-[3px] w-5 rounded-full bg-[rgba(34,41,42,0.25)]" />
          <span className="h-[38%] w-full rounded-md bg-mark" />
          <Bar w="80%" h={4} />
          <Bar w="60%" h={4} />
          <span className="mt-auto grid grid-cols-3 gap-1">
            <span className="h-3 rounded bg-[rgba(34,41,42,0.1)]" />
            <span className="h-3 rounded bg-[rgba(34,41,42,0.1)]" />
            <span className="h-3 rounded bg-[rgba(34,41,42,0.1)]" />
          </span>
        </div>
      </div>
    ),
  },
  /* Process artefacts — loud in the mess, gone once it's resolved. */
  {
    id: "note-1",
    w: 13,
    h: 12,
    depth: 1.5,
    chaos: { x: 40, y: 44, r: -11, s: 1.05, o: 1 },
    order: { x: 30, y: 30, r: 0, s: 0.4, o: 0 },
    node: <StickyNote tone="#FFD966">who is this for?</StickyNote>,
  },
  {
    id: "note-2",
    w: 13,
    h: 12,
    depth: 1.35,
    chaos: { x: 60, y: 68, r: 13, s: 1.05, o: 1 },
    order: { x: 44, y: 56, r: 0, s: 0.4, o: 0 },
    desktopOnly: true,
    node: <StickyNote tone="#A8E6CF">step 4 = 6 clicks</StickyNote>,
  },
  {
    id: "note-3",
    w: 13,
    h: 12,
    depth: 1.6,
    chaos: { x: 25, y: 25, r: 8, s: 1.05, o: 1 },
    order: { x: 26, y: 34, r: 0, s: 0.4, o: 0 },
    desktopOnly: true,
    node: <StickyNote tone="#FFB5A7">excel sheet??</StickyNote>,
  },
  {
    id: "squiggle",
    w: 20,
    depth: 1.8,
    chaos: { x: 40, y: 88, r: -6, s: 1.1, o: 1 },
    order: { x: 46, y: 62, r: 0, s: 0.5, o: 0 },
    node: <Squiggle />,
  },
  {
    id: "flow",
    w: 26,
    depth: 1.25,
    chaos: { x: 70, y: 10, r: 6, s: 1.05, o: 1 },
    order: { x: 56, y: 34, r: 0, s: 0.5, o: 0 },
    desktopOnly: true,
    node: <FlowNodes />,
  },
  /* The comment sticks around — feedback never really leaves. */
  {
    id: "comment",
    w: 30,
    depth: 1.7,
    chaos: { x: 20, y: 94, r: -8, s: 0.94 },
    order: { x: 66, y: 15, r: 0, s: 1 },
    node: <CommentPin>looks good, ship it</CommentPin>,
  },
];

function Artifact({
  piece,
  progress,
  px,
  py,
  size,
  reduced,
  compact,
  index,
}: {
  piece: Piece;
  progress: MotionValue<number>;
  px: MotionValue<number>;
  py: MotionValue<number>;
  size: { w: number; h: number };
  reduced: boolean;
  compact: boolean;
  index: number;
}) {
  const { order, depth } = piece;

  /* On a narrow canvas the same scatter would push pieces off the edge, so
     the mess is pulled back toward the middle rather than re-authored. */
  const chaos = compact
    ? {
        ...piece.chaos,
        x: 50 + (piece.chaos.x - 50) * 0.74,
        y: 50 + (piece.chaos.y - 50) * 0.9,
        s: piece.chaos.s * 0.94,
      }
    : piece.chaos;

  const toPx = (v: number, axis: "w" | "h") => (v / 100) * size[axis];

  const x = useTransform([progress, px], ([p, mx]: number[]) => {
    const base = toPx(chaos.x + (order.x - chaos.x) * p, "w");
    return base + mx * depth * 26 * (1 - p);
  });

  const y = useTransform([progress, py], ([p, my]: number[]) => {
    const base = toPx(chaos.y + (order.y - chaos.y) * p, "h");
    return base + my * depth * 20 * (1 - p);
  });

  const rotate = useTransform(progress, (p) => chaos.r + (order.r - chaos.r) * p);
  const scale = useTransform(progress, (p) => chaos.s + (order.s - chaos.s) * p);
  const opacity = useTransform(progress, (p) => {
    const from = chaos.o ?? 1;
    const to = order.o ?? 1;
    return from + (to - from) * p;
  });

  return (
    /* Three nested transforms on purpose: position, centring and character
       never fight over the same `transform` string. */
    <motion.div
      className={`absolute left-0 top-0 ${piece.desktopOnly ? "hidden sm:block" : ""}`}
      style={{
        width: `${piece.w}%`,
        height: piece.h ? `${piece.h}%` : undefined,
        x,
        y,
        zIndex: piece.id === "frame" ? 0 : index + 1,
      }}
    >
      <div className="h-full -translate-x-1/2 -translate-y-1/2">
        <motion.div
          className="h-full"
          style={{ rotate, scale, opacity }}
          /* Idle drift while things are still messy. */
          animate={reduced ? undefined : { y: [0, index % 2 ? -5 : 5, 0] }}
          transition={{
            duration: 5 + (index % 4),
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.22,
          }}
        >
          {piece.node}
        </motion.div>
      </div>
    </motion.div>
  );
}

export function HeroCanvas({
  className = "",
  scrollTarget,
}: {
  className?: string;
  /** The hero section itself, so progress starts at 0 with the page at the top. */
  scrollTarget?: React.RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const compact = size.w > 0 && size.w < 480;
  const reduced = useReducedMotion() ?? false;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const px = useSpring(rawX, { stiffness: 90, damping: 22, mass: 0.9 });
  const py = useSpring(rawY, { stiffness: 90, damping: 22, mass: 0.9 });

  const { scrollYProgress } = useScroll({
    target: scrollTarget ?? ref,
    offset: ["start start", "end start"],
  });

  /* Chaotic at rest, resolved roughly half a hero later — the payoff lands
     while the composition is still on screen. */
  const rawEased = useTransform(scrollYProgress, [0.01, 0.3], [0, 1], {
    clamp: true,
  });
  /* Asked for less movement? Show the resolved product, skip the journey. */
  const eased = useTransform(rawEased, (v) => (reduced ? 1 : v));
  const progress = useSpring(eased, {
    stiffness: 110,
    damping: 26,
    mass: 0.7,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      rawX.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 2);
      rawY.set(((e.clientY - (r.top + r.height / 2)) / r.height) * 2);
    };
    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, [rawX, rawY, reduced]);

  return (
    <div
      ref={ref}
      className={`pointer-events-none relative aspect-[4/3.4] w-full sm:aspect-[4/3.6] ${className}`}
      aria-hidden="true"
    >
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: size.w ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      >
        {pieces.map((piece, i) => (
          <Artifact
            key={piece.id}
            piece={piece}
            index={i}
            progress={progress}
            px={px}
            py={py}
            size={size}
            reduced={reduced}
            compact={compact}
          />
        ))}
      </motion.div>
    </div>
  );
}
