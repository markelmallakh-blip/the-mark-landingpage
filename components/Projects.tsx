"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

const HASH = "#work/";

/** The angle between one card and the next around the curved wall. */
const STEP_RAD = (34 * Math.PI) / 180;
/** Cards further round than this are facing away, so they're left out. */
const MAX_RAD = (84 * Math.PI) / 180;
/** The space between two cards, as a share of a card's width. */
const GAP = 0.07;

export function Projects() {
  const [active, setActive] = useState<string | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  /* Deep links: /#work/project-01 opens straight into the case study. */
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash;
      setActive(hash.startsWith(HASH) ? hash.slice(HASH.length) : null);
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  const open = useCallback((slug: string, el: HTMLElement) => {
    lastTrigger.current = el;
    setActive(slug);
    window.history.pushState({ project: slug }, "", `${HASH}${slug}`);
  }, []);

  const navigate = useCallback((slug: string) => {
    setActive(slug);
    window.history.replaceState({ project: slug }, "", `${HASH}${slug}`);
  }, []);

  const close = useCallback(() => {
    setActive(null);
    window.history.pushState(null, "", "#work");
    /* Send focus back where it came from. */
    lastTrigger.current?.focus({ preventScroll: true });
  }, []);

  // Work arrives as a navy sheet sliding up over the hero's last frame, which
  // holds still underneath: inset with round shoulders, then full width.
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: arriving } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.28"],
  });
  const sheetScale = useTransform(arriving, [0, 1], [0.88, 1]);
  const shoulder = useTransform(arriving, [0, 0.85, 1], [36, 22, 0]);

  return (
    <section
      ref={sectionRef}
      id="work"
      data-nav="dark"
      className={`relative z-10 scroll-mt-24 text-paper ${reduced ? "" : "-mt-[100svh]"}`}
      aria-labelledby="work-title"
    >
      <motion.div
        style={
          reduced
            ? undefined
            : {
                scale: sheetScale,
                borderTopLeftRadius: shoulder,
                borderTopRightRadius: shoulder,
              }
        }
        className="origin-top overflow-hidden bg-navy pt-24 pb-8 md:pt-32 md:pb-12"
      >
        <Slider onOpen={open} />
      </motion.div>
      {/* Outside the sheet: a scaled parent would stop the drawer filling the screen. */}
      <ProjectModal slug={active} onClose={close} onNavigate={navigate} />
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Slider({ onOpen }: { onOpen: (slug: string, el: HTMLElement) => void }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const n = projects.length;
  /* Everything that moves lives here, outside React, so a drag never re-renders. */
  const s = useRef({
    pos: 0, // which card is in the middle; fractional while moving, unbounded so it loops
    target: 0,
    raf: 0,
    last: 0,
    step: 1,
    down: false,
    moved: false,
    x: 0,
    startPos: 0,
    lastX: 0,
    lastT: 0,
    v: 0,
    wheel: 0,
  });

  /** A card's place relative to the middle, taking the short way round the loop. */
  const around = useCallback(
    (i: number, from: number) => {
      let d = (((i - from) % n) + n) % n;
      if (d > n / 2) d -= n;
      return d;
    },
    [n]
  );

  /* Stand every card on the inside of a cylinder: its place in the loop
     becomes an angle, so neighbours turn in towards the middle one and come
     forward, edge to edge, like prints on a curved wall. The track's own
     perspective gives them all one vanishing point. */
  const paint = useCallback(() => {
    const track = trackRef.current;
    const items = track?.children as HTMLCollectionOf<HTMLElement> | undefined;
    const width = items?.[0]?.offsetWidth;
    if (!items || !width) return;
    const st = s.current;
    st.step = width * (1 + GAP);
    const radius = st.step / STEP_RAD;

    for (let i = 0; i < items.length; i++) {
      const el = items[i];
      const d = around(i, st.pos);
      const angle = d * STEP_RAD;
      // Past the side of the cylinder a card would face away: leave it out.
      if (Math.abs(angle) > MAX_RAD) {
        el.style.visibility = "hidden";
        continue;
      }
      el.style.visibility = "visible";
      el.style.zIndex = String(100 - Math.round(Math.abs(d) * 10));
      el.style.transform = `translate3d(${(radius * Math.sin(angle)).toFixed(1)}px,0,${(
        radius *
        (1 - Math.cos(angle))
      ).toFixed(1)}px) rotateY(${(-angle).toFixed(4)}rad)`;
    }
  }, [around]);

  const tick = useCallback(
    (t: number) => {
      const st = s.current;
      st.raf = 0;
      if (st.down) return;
      const dt = Math.min(0.05, Math.max(0.001, (t - st.last) / 1000));
      st.last = t;
      const diff = st.target - st.pos;
      if (Math.abs(diff) < 0.001) {
        st.pos = st.target;
        paint();
        return;
      }
      st.pos += diff * (1 - Math.exp(-dt * 8));
      paint();
      st.raf = requestAnimationFrame(tick);
    },
    [paint]
  );

  const goTo = useCallback(
    (target: number) => {
      const st = s.current;
      st.target = target;
      if (reduce) {
        st.pos = target;
        paint();
      } else if (!st.raf) {
        st.last = performance.now();
        st.raf = requestAnimationFrame(tick);
      }
    },
    [paint, reduce, tick]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const st = s.current;
    paint();

    /* A sideways swipe on a trackpad turns the wall; up and down still scrolls the page. */
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      st.pos += e.deltaX / st.step;
      st.target = st.pos;
      paint();
      window.clearTimeout(st.wheel);
      st.wheel = window.setTimeout(() => goTo(Math.round(st.pos)), 140);
    };

    track.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", paint);
    return () => {
      cancelAnimationFrame(st.raf);
      st.raf = 0;
      window.clearTimeout(st.wheel);
      track.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", paint);
    };
  }, [goTo, paint]);

  /* Drag with a mouse or a finger. */
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const st = s.current;
    cancelAnimationFrame(st.raf);
    st.raf = 0;
    Object.assign(st, {
      down: true,
      moved: false,
      x: e.clientX,
      startPos: st.pos,
      lastX: e.clientX,
      lastT: e.timeStamp,
      v: 0,
    });
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const st = s.current;
    if (!st.down) return;
    const dx = e.clientX - st.x;
    if (!st.moved && Math.abs(dx) > 6) {
      st.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      (e.currentTarget as HTMLElement).style.cursor = "grabbing";
    }
    if (!st.moved) return;
    const dt = e.timeStamp - st.lastT;
    if (dt > 0) st.v = 0.7 * ((e.clientX - st.lastX) / dt) + 0.3 * st.v;
    st.lastX = e.clientX;
    st.lastT = e.timeStamp;
    st.pos = st.startPos - dx / st.step;
    paint();
  };
  const endDrag = (e: React.PointerEvent) => {
    const st = s.current;
    if (!st.down) return;
    st.down = false;
    (e.currentTarget as HTMLElement).style.cursor = "";
    if (!st.moved) return;
    // Carry the throw on a little, then settle on the nearest card.
    const thrown = Math.max(-1.5, Math.min(1.5, (-st.v * 220) / st.step));
    goTo(Math.round(st.pos + thrown));
    // The click that follows a drag is swallowed below; then forget the drag.
    window.setTimeout(() => (st.moved = false), 0);
  };

  const indexOf = (target: EventTarget) => {
    const li = (target as HTMLElement).closest?.("[data-slide]");
    return li && trackRef.current ? Array.prototype.indexOf.call(trackRef.current.children, li) : -1;
  };

  return (
    <>
      <div className="container-mark">
        <SectionHeader
          label="Selected work"
          id="work-title"
          tone="paper"
          cut="var(--color-navy)"
          title="Marks we’ve left"
          intro="Websites, shops and booking platforms designed for clients in Egypt, Saudi Arabia and the UAE."
        />
      </div>

      <Reveal delay={0.15}>
        <ul
          ref={trackRef}
          aria-roledescription="carousel"
          aria-label="Projects. Drag, or use the left and right arrow keys, to move between them."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={(e) => {
            const st = s.current;
            const stop = () => {
              e.preventDefault();
              e.stopPropagation();
            };
            // A drag that ends on a card shouldn't open it.
            if (st.moved) return stop();
            // A card at the side comes to the middle first; the middle one opens.
            const i = indexOf(e.target);
            if (i < 0) return;
            const middle = Math.round(st.target);
            const d = around(i, middle);
            if (d !== 0) {
              stop();
              goTo(middle + d);
            }
          }}
          onFocusCapture={(e) => {
            // Tabbing to a card at the side brings it round (a click is handled above).
            const st = s.current;
            if (st.down) return;
            const i = indexOf(e.target);
            if (i < 0) return;
            const middle = Math.round(st.target);
            const d = around(i, middle);
            if (d !== 0) goTo(middle + d);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") goTo(Math.round(s.current.target) + 1);
            if (e.key === "ArrowLeft") goTo(Math.round(s.current.target) - 1);
          }}
          className="relative mt-6 grid touch-pan-y select-none justify-center py-14 [perspective:1680px] [--card:72vw] sm:[--card:52vw] md:mt-8 md:cursor-grab md:py-20 lg:[perspective:1920px] lg:[--card:min(30vw,34rem)] [&_img]:pointer-events-none"
        >
          {projects.map((p, i) => (
            <li
              key={p.slug}
              data-slide=""
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
              // Until the script lays the wall out, only the first card shows.
              style={{ visibility: i === 0 ? "visible" : "hidden" }}
              className="col-start-1 row-start-1 w-[var(--card)] will-change-transform"
            >
              <ProjectCard project={p} onOpen={onOpen} priority={i < 2 || i === n - 1} />
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
