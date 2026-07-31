"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight } from "./ui/Marks";

type Mode = "default" | "view" | "cta" | "drag" | "close" | "hidden";

const labels: Partial<Record<Mode, string>> = {
  view: "View",
  drag: "Drag",
  close: "Close",
};

/**
 * Desktop-only cursor. It never runs on touch devices, and it bails out
 * entirely under prefers-reduced-motion — the native cursor is the safer
 * default when someone has asked for less movement.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 900, damping: 45, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 900, damping: 45, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ok = fine.matches && !calm.matches;
    setEnabled(ok);
    if (!ok) return;

    document.body.dataset.cursor = "on";

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const el = (e.target as HTMLElement | null)?.closest?.(
        "[data-cursor-target]"
      ) as HTMLElement | null;
      const next = (el?.dataset.cursorTarget as Mode) ?? "default";
      setMode(next);
    };

    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);

    return () => {
      delete document.body.dataset.cursor;
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, [x, y]);

  if (!enabled) return null;

  const label = labels[mode];
  const isLabelled = Boolean(label);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[999] hidden md:block"
    >
      <motion.div
        className="absolute left-0 top-0"
        style={{ x: sx, y: sy }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.15 }}
      >
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 rounded-full bg-mark font-medium text-white"
          animate={{
            width: isLabelled ? 78 : mode === "cta" ? 46 : 10,
            height: isLabelled ? 78 : mode === "cta" ? 46 : 10,
            opacity: mode === "cta" ? 0.22 : 1,
          }}
          transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.6 }}
        >
          <AnimatePresence mode="wait">
            {isLabelled && (
              <motion.span
                key={mode}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.16 }}
                className="flex items-center gap-1 text-[0.6875rem] uppercase tracking-[0.08em]"
              >
                {label}
                {mode === "drag" ? (
                  <ArrowRight className="size-3" />
                ) : mode === "view" ? (
                  <ArrowUpRight className="size-3" />
                ) : null}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
