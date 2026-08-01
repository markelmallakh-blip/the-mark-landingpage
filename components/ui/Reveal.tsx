"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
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
 * Deterministic pseudo-random in [0,1). Seeded by character index so the
 * server and the client generate identical scatter — Math.random() here would
 * mismatch on hydration and React would throw the markup away.
 */
const scatter = (i: number, salt: number) => {
  const v = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Per-character headline entrance: every letter starts at its own random
 * offset and rotation, then settles onto the baseline in a left-to-right
 * stagger. Scattered type resolving into a clean line — the same chaos → order
 * idea the hero canvas runs on, at the scale of a word.
 *
 * Words stay unbroken (`inline-block` per word) so the line still wraps at
 * word boundaries. The animated characters are hidden from assistive tech and
 * the real string is exposed via aria-label, so it reads as one sentence.
 */
export function WaveText({
  lines,
  className,
  delay = 0,
  id,
  accentFinal = false,
  as: Tag = "h2",
}: {
  lines: string[];
  className?: string;
  delay?: number;
  id?: string;
  /** Colour the last character — the brand full stop. */
  accentFinal?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[Tag];
  const label = lines.join(" ");
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  let charIndex = 0;
  const totalChars = lines.reduce((n, l) => n + l.length, 0);

  /**
   * Server-render the plain, settled headline and only split it into animated
   * characters after mount.
   *
   * Framer serialises a motion element's inline style differently on the
   * server than the client computes it — `transform-origin` vs
   * `transformOrigin`, `"0"` vs `0` — so SSR-ing 36 animated spans is a
   * guaranteed hydration mismatch no matter how the numbers are rounded.
   * Rendering the text plainly sidesteps the whole class of problem, and has
   * the nice side effect that the headline is readable with JS disabled.
   * The section sits well below the fold, so the swap is never seen.
   */
  if (!ready) {
    return (
      <Tag className={className} id={id}>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      id={id}
      aria-label={label}
      initial="hidden"
      whileInView="show"
      viewport={viewportSoft}
    >
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden="true">
          {line.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {word.split("").map((char, ci) => {
                const i = charIndex++;
                const isFinal =
                  accentFinal && li === lines.length - 1 && i === totalChars - 1;

                return (
                  <motion.span
                    key={ci}
                    className={`inline-block ${isFinal ? "text-mark" : ""}`}
                    style={{ transformOrigin: "50% 60%" }}
                    variants={{
                      hidden: reduced
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            /* Spread wide enough to read as thrown, not nudged. */
                            y: `${r2(-70 + scatter(i, 1) * 260)}%`,
                            x: `${r2((scatter(i, 2) - 0.5) * 90)}%`,
                            rotate: r2((scatter(i, 3) - 0.5) * 58),
                          },
                      show: {
                        opacity: 1,
                        y: "0%",
                        x: "0%",
                        rotate: 0,
                        transition: reduced
                          ? { duration: 0.25, delay: 0 }
                          : {
                              type: "spring",
                              stiffness: 190,
                              damping: 24,
                              mass: 0.9,
                              delay: delay + i * 0.028,
                            },
                      },
                    }}
                  >
                    {char}
                  </motion.span>
                );
              })}
              {/* the space that split() ate */}
              {wi < line.split(" ").length - 1 && (
                <span className="inline-block">&nbsp;</span>
              )}
            </span>
          ))}
        </span>
      ))}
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
