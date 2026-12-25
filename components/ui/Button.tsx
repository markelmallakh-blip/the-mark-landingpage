"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { ReactNode, MouseEvent } from "react";
import { useRef } from "react";

type Variant = "primary" | "outline" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-[0.5rem] font-medium " +
  "transition-colors duration-300 will-change-transform select-none";

const variants: Record<Variant, string> = {
  primary: "bg-mark text-white hover:bg-mark-ink",
  outline:
    "border border-line-strong text-ink hover:border-mark hover:bg-mark hover:text-paper",
  ghost: "text-ink hover:text-mark",
  inverse: "bg-paper text-mark hover:bg-ink hover:text-paper",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base md:h-[3.75rem] md:px-9 md:text-[1.0625rem]",
};

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Pull strength in px. 0 disables the magnet. */
  magnetic?: number;
  external?: boolean;
  ariaLabel?: string;
};

/**
 * A button that leans toward the cursor. The pull is small on purpose —
 * enough to feel alive, never enough to make the target hard to hit.
 */
export function MarkButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  magnetic = 0,
  external,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 20, mass: 0.5 });
  const y = useSpring(my, { stiffness: 260, damping: 20, mass: 0.5 });

  const pull = reduced ? 0 : magnetic;

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (!pull || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - (r.left + r.width / 2)) / r.width) * pull * 2);
    my.set(((e.clientY - (r.top + r.height / 2)) / r.height) * pull * 2);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const shared = {
    ref: ref as never,
    className: cls,
    style: { x, y },
    onMouseMove: handleMove,
    onMouseLeave: reset,
    "data-cursor-target": "cta",
    "aria-label": ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...shared}
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...shared} type="button" onClick={onClick}>
      {children}
    </motion.button>
  );
}
