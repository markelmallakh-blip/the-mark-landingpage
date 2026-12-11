"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * THE TRAVELLING DOT
 * ------------------------------------------------------------------
 * The hero's full stop leaves its headline and travels with the reader.
 * The scroll position alone decides where it is:
 *
 *   [data-dot-stop]        a stop: the dot docks on this element, matching
 *                          its size (heading full stops, point bullets)
 *   [data-dot-at="0.95"]   with a stop inside a pinned [data-dot-pin]
 *                          section: arrive at that point of its scroll
 *   [data-dot-stop="fill"] a section: the dot grows until it covers the
 *                          screen, holds while the section is in view,
 *                          then shrinks to the next stop
 *
 * Stops are read from the DOM in document order, so adding one is just a
 * matter of adding the attribute. The dot sits behind the page content
 * (z-index -1, above the page canvas), so it never covers text.
 * With reduced motion on, nothing travels: every stop stays a plain dot.
 */

type Kind = "mark" | "fill-start" | "fill-end";
type Point = { el: HTMLElement; kind: Kind; at: number; x: number; y: number; d: number };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Minimum scroll distance between two stops, so stacked stops still take turns. */
const MIN_GAP = 140;
/** Keep the dot clear of the fixed navbar. */
const NAV_CLEAR = 104;
/** Above this diameter the dot is a fill and moves behind the content. */
const FLOAT_MAX = 64;

export function TravelingDot() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const dot = ref.current;
    if (reduced || !dot) return;

    const root = document.documentElement;
    root.dataset.dot = "on";

    const collect = () =>
      [...document.querySelectorAll<HTMLElement>("[data-dot-stop]")].flatMap(
        (el): { el: HTMLElement; kind: Kind }[] =>
          el.dataset.dotStop === "fill"
            ? [
                { el, kind: "fill-start" },
                { el, kind: "fill-end" },
              ]
            : [{ el, kind: "mark" }]
      );

    let stops = collect();
    let raf = 0;
    let last = "";
    let active: HTMLElement | null = null;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!stops.length) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const sy = window.scrollY;
      const cover = Math.hypot(vw, vh) + 40;

      /* Where every stop is right now, and the scroll position that "owns" it. */
      const pts: Point[] = stops.map(({ el, kind }) => {
        const r = el.getBoundingClientRect();
        if (kind === "mark") {
          const cy = r.top + r.height / 2;
          /*
           * A stop inside a pinned (sticky) section never scrolls to the middle
           * of the screen, so it names the point in the section's own scroll
           * where the dot should arrive: data-dot-at="0.95".
           */
          const pin = el.dataset.dotAt ? el.closest<HTMLElement>("[data-dot-pin]") : null;
          const at = pin
            ? (() => {
                const pr = pin.getBoundingClientRect();
                return pr.top + sy + Number(el.dataset.dotAt) * Math.max(0, pr.height - vh);
              })()
            : cy + sy - vh * 0.5;
          return { el, kind, at, x: r.left + r.width / 2, y: cy, d: r.width };
        }
        const edge = kind === "fill-start" ? r.top : r.bottom;
        return { el, kind, at: edge + sy - vh * 0.5, x: vw / 2, y: vh / 2, d: cover };
      });
      /* Route by scroll position, not DOM order (a pinned stop can come first). */
      pts.sort((m, n) => m.at - n.at);
      pts[0].at = Math.max(0, pts[0].at);
      for (let i = 1; i < pts.length; i++) {
        pts[i].at = Math.max(pts[i].at, pts[i - 1].at + MIN_GAP);
      }

      let i = 0;
      while (i < pts.length - 1 && pts[i + 1].at <= sy) i++;
      const A = pts[i];
      const B = pts[Math.min(i + 1, pts.length - 1)];
      /*
       * Ride along with the current stop, then make the jump over the last
       * stretch of scroll before the next one. However long the gap between
       * stops, the dot never leaves the screen: it waits at the edge.
       */
      const flight = Math.min(B.at - A.at, vh * 0.7);
      const p = A === B ? 0 : easeInOut(clamp((sy - (B.at - flight)) / flight, 0, 1));

      const keep = (pt: Point) =>
        /* Past the last stop it simply stays docked and scrolls away with it. */
        pt.kind === "mark" && A !== B
          ? { x: clamp(pt.x, 24, vw - 24), y: clamp(pt.y, NAV_CLEAR, vh - 32) }
          : { x: pt.x, y: pt.y };
      const a = keep(A);
      const b = keep(B);

      const x = a.x + (b.x - a.x) * p;
      let y = a.y + (b.y - a.y) * p;
      const d = A.d + (B.d - A.d) * p;

      /* Stop-to-stop moves are hops, not slides. */
      if (A.kind === "mark" && B.kind === "mark" && A !== B) {
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        y -= Math.sin(Math.PI * p) * Math.min(160, dist * 0.35);
      }

      const key = `${x.toFixed(1)}|${y.toFixed(1)}|${d.toFixed(1)}`;
      if (key !== last) {
        last = key;
        dot.style.width = `${d}px`;
        dot.style.height = `${d}px`;
        dot.style.transform = `translate3d(${x - d / 2}px, ${y - d / 2}px, 0)`;
        /*
         * Small, it travels over the page (photos and film included). Once it
         * grows into a fill it drops behind the content, so text stays on top.
         */
        dot.style.zIndex = d < FLOAT_MAX ? "90" : "-1";
      }

      /* Let the docked stop's row highlight itself (see .dot-row in globals.css). */
      const near = p < 0.5 ? A : B;
      const next = near.kind === "mark" ? near.el : null;
      if (next !== active) {
        active?.removeAttribute("data-dot-active");
        next?.setAttribute("data-dot-active", "");
        active = next;
      }
    };

    /* Content can shift stops in and out (e.g. late-loading sections). */
    const mo = new MutationObserver(() => {
      stops = collect();
    });
    mo.observe(document.getElementById("main") ?? document.body, {
      childList: true,
      subtree: true,
    });

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      active?.removeAttribute("data-dot-active");
      delete root.dataset.dot;
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-10 rounded-full bg-mark"
      style={{ width: 0, height: 0, willChange: "transform, width, height" }}
    />
  );
}
