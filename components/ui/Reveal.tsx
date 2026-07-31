"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeOutExpo, viewportSoft } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "span" | "p";
};

/** Generic scroll-in. Collapses to a plain fade when reduced motion is on. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = "div",
}: RevealProps) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportSoft}
      transition={{ duration: reduced ? 0.2 : 0.7, ease: easeOutExpo, delay: reduced ? 0 : delay }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Headline reveal. Pass each visual line as a separate string so the mask
 * animates line by line — the line breaks are an editorial decision, not a
 * side effect of the viewport width.
 */
export function MaskText({
  lines,
  className,
  lineClassName,
  delay = 0,
  id,
  as: Tag = "h2",
}: {
  lines: (string | ReactNode)[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[Tag];

  /* The trigger has to live on the unclipped parent: a line sitting at
     translateY(110%) is clipped by its own mask, so an observer watching it
     would never see it intersect — and it would never reveal. */
  return (
    <MotionTag
      className={className}
      id={id}
      initial="hidden"
      whileInView="show"
      viewport={viewportSoft}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`block ${lineClassName ?? ""}`}
            variants={{
              hidden: { y: reduced ? 0 : "110%", opacity: reduced ? 0 : 1 },
              show: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration: reduced ? 0.25 : 0.9,
                  ease: easeOutExpo,
                  delay: reduced ? 0 : delay + i * 0.08,
                },
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
