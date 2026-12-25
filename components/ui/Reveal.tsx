"use client";

import { useInView } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";

type Tag = "div" | "li" | "span" | "p" | "section" | "ul" | "ol" | "dl" | "figure";

/** True once the element has scrolled into view; stays true. */
export function useEntered<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const entered = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  return [ref, entered] as const;
}

/**
 * A block that rises into place the first time it's scrolled to. The motion is
 * a CSS transition (see "Entrances" in globals.css): this only flips data-in.
 * `delay` is in seconds, for staggering siblings.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
  style,
}: {
  children: ReactNode;
  delay?: number;
  /** Kept for older call sites; the distance is set in CSS. */
  y?: number;
  className?: string;
  as?: Tag;
  style?: CSSProperties;
}) {
  const [ref, entered] = useEntered<HTMLElement>();
  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      data-reveal="rise"
      data-in={entered ? "" : undefined}
      className={className}
      style={{ ...style, "--d": `${Math.round(delay * 1000)}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

/**
 * A headline that comes up word by word. Screen readers get the sentence as
 * one string; the animated words are hidden from them.
 */
export function Headline({
  text,
  id,
  as: Tag = "h2",
  className = "",
  end,
  delay = 0,
}: {
  text: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Rides in with the last word — the brand full stop. */
  end?: ReactNode;
  delay?: number;
}) {
  const [ref, entered] = useEntered<HTMLHeadingElement>();
  const words = text.split(" ");
  return (
    <Tag
      ref={ref}
      id={id}
      aria-label={text}
      data-reveal="words"
      data-in={entered ? "" : undefined}
      className={className}
      style={{ "--d": `${Math.round(delay * 1000)}ms` } as CSSProperties}
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="hl-word">
            <span style={{ "--i": i } as CSSProperties}>
              {w}
              {i === words.length - 1 && end}
            </span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
