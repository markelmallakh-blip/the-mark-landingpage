"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef } from "react";

/* ============================================================
   Service 01 — a tangle of steps resolving into one clean journey.
   ============================================================ */

type Step = {
  id: string;
  chaos: { x: number; y: number; r: number };
  order: { x: number; y: number };
  label: string;
};

const NODE_W = 84;
const NODE_H = 56;

const steps: Step[] = [
  { id: "n1", chaos: { x: 24, y: 14, r: -12 }, order: { x: 12, y: 87 }, label: "Ask" },
  { id: "n2", chaos: { x: 256, y: 6, r: 9 }, order: { x: 122, y: 87 }, label: "Map" },
  { id: "n3", chaos: { x: 44, y: 152, r: 14 }, order: { x: 232, y: 87 }, label: "Flow" },
  { id: "n4", chaos: { x: 306, y: 156, r: -8 }, order: { x: 342, y: 87 }, label: "Wire" },
];

function FlowNode({
  node,
  p,
  index,
}: {
  node: Step;
  p: MotionValue<number>;
  index: number;
}) {
  const x = useTransform(p, (v) => node.chaos.x + (node.order.x - node.chaos.x) * v);
  const y = useTransform(p, (v) => node.chaos.y + (node.order.y - node.chaos.y) * v);
  const rotate = useTransform(p, (v) => node.chaos.r * (1 - v));

  return (
    <motion.g style={{ x, y, rotate, transformBox: "fill-box", transformOrigin: "center" }}>
      <rect
        width={NODE_W}
        height={NODE_H}
        rx={12}
        fill="var(--color-paper)"
        stroke="rgba(34,41,42,0.18)"
      />
      <text
        x={14}
        y={26}
        fontSize={13}
        fontFamily="var(--font-mono)"
        fill="rgba(34,41,42,0.7)"
      >
        {node.label}
      </text>
      <rect x={14} y={36} width={52} height={6} rx={3} fill="rgba(34,41,42,0.12)" />
      <circle
        cx={NODE_W - 16}
        cy={20}
        r={4.5}
        fill={index === 3 ? "var(--color-mark)" : "rgba(34,41,42,0.14)"}
      />
    </motion.g>
  );
}

export function FlowResolveVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  });
  const raw = useTransform(scrollYProgress, [0.05, 0.8], [0, 1], { clamp: true });
  const settled = useTransform(raw, (v) => (reduced ? 1 : v));
  const p = useSpring(settled, { stiffness: 120, damping: 28, mass: 0.7 });

  const tangleOpacity = useTransform(p, [0, 0.55], [1, 0]);
  const railLength = useTransform(p, [0.25, 1], [0, 1]);
  const questionsOpacity = useTransform(p, [0, 0.4], [1, 0]);

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden rounded-mark-lg border border-line bg-paper-2 p-4 md:p-6"
    >
      <svg
        viewBox="0 0 440 230"
        className="w-full"
        role="img"
        aria-label="Scattered, tangled steps rearranging into a single clear four-step journey"
      >
        {/* the mess */}
        <motion.g style={{ opacity: reduced ? 0 : tangleOpacity }}>
          <path
            d="M64 58c66 38-32 72 44 100s132-42 164 10-44 46-98 32"
            fill="none"
            stroke="rgba(34,41,42,0.3)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="5 8"
          />
          <path
            d="M128 36c76-10 98 62 164 32"
            fill="none"
            stroke="rgba(34,41,42,0.22)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="5 8"
          />
        </motion.g>

        <motion.g style={{ opacity: reduced ? 0 : questionsOpacity }} fill="var(--color-pink)">
          <text x="196" y="84" fontSize="30" fontFamily="var(--font-mono)">?</text>
          <text x="102" y="156" fontSize="22" fontFamily="var(--font-mono)">?</text>
          <text x="358" y="66" fontSize="18" fontFamily="var(--font-mono)">?</text>
        </motion.g>

        {/* the resolved rail */}
        <motion.path
          d="M96 115h26M206 115h26M316 115h26"
          fill="none"
          stroke="var(--color-mark)"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ pathLength: reduced ? 1 : railLength }}
        />

        {steps.map((n, i) => (
          <FlowNode key={n.id} node={n} p={p} index={i} />
        ))}
      </svg>
    </div>
  );
}

/* ============================================================
   Service 02 — one system, three widths.
   ============================================================ */

function DeviceChrome({
  accent,
  rows = 3,
}: {
  accent: string;
  rows?: number;
}) {
  return (
    <div className="flex h-full w-full flex-col gap-2 p-3">
      <span className="h-1/3 w-full rounded-lg" style={{ background: accent }} />
      {Array.from({ length: rows }).map((_, i) => (
        <span
          key={i}
          className="block h-1.5 rounded-full bg-[rgba(34,41,42,0.14)]"
          style={{ width: `${88 - i * 18}%` }}
        />
      ))}
      <span className="mt-auto flex gap-1.5">
        <span className="h-4 w-10 rounded-full bg-[rgba(34,41,42,0.1)]" />
        <span className="h-4 w-8 rounded-full bg-[rgba(34,41,42,0.1)]" />
      </span>
    </div>
  );
}

export function DeviceStackVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 90%", "end 30%"],
  });
  const p = useSpring(
    useTransform(scrollYProgress, [0, 0.85], [0, 1], { clamp: true }),
    { stiffness: 110, damping: 26 }
  );

  const deskY = useTransform(p, [0, 1], [26, -10]);
  const tabletY = useTransform(p, [0, 1], [50, 8]);
  const tabletX = useTransform(p, [0, 1], [-10, 0]);
  const phoneY = useTransform(p, [0, 1], [70, 18]);
  const phoneX = useTransform(p, [0, 1], [-24, 0]);

  const still = { y: 0, x: 0 };

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-mark-lg border border-line bg-paper-2"
      role="img"
      aria-label="A desktop, tablet and mobile screen from one design system, layered with depth"
    >
      {/* desktop */}
      <motion.div
        className="absolute left-[6%] top-[10%] w-[74%] overflow-hidden rounded-xl border border-[rgba(34,41,42,0.14)] bg-white shadow-[0_30px_60px_-40px_rgba(34,41,42,0.7)]"
        style={reduced ? still : { y: deskY }}
      >
        <div className="flex items-center gap-1.5 border-b border-[rgba(34,41,42,0.1)] px-3 py-2">
          <span className="size-1.5 rounded-full bg-[rgba(34,41,42,0.16)]" />
          <span className="size-1.5 rounded-full bg-[rgba(34,41,42,0.16)]" />
          <span className="size-1.5 rounded-full bg-[rgba(34,41,42,0.16)]" />
        </div>
        <div className="aspect-[16/10]">
          <DeviceChrome accent="var(--color-mark)" rows={3} />
        </div>
      </motion.div>

      {/* tablet */}
      <motion.div
        className="absolute bottom-[6%] left-[38%] w-[36%] overflow-hidden rounded-xl border border-[rgba(34,41,42,0.16)] bg-white shadow-[0_24px_50px_-34px_rgba(34,41,42,0.8)]"
        style={reduced ? still : { y: tabletY, x: tabletX }}
      >
        <div className="aspect-[3/4]">
          <DeviceChrome accent="var(--color-teal)" rows={2} />
        </div>
      </motion.div>

      {/* mobile */}
      <motion.div
        className="absolute bottom-[4%] right-[7%] w-[21%] overflow-hidden rounded-[1.1rem] border border-[rgba(34,41,42,0.18)] bg-white shadow-[0_24px_46px_-30px_rgba(34,41,42,0.9)]"
        style={reduced ? still : { y: phoneY, x: phoneX }}
      >
        <div className="aspect-[9/17]">
          <DeviceChrome accent="var(--color-pink)" rows={2} />
        </div>
      </motion.div>
    </div>
  );
}
