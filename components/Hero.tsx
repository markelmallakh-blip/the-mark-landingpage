"use client";

import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { easeOutExpo } from "@/lib/motion";
import { asset } from "@/lib/site";
import { MarkButton } from "./ui/Button";
import { ArrowDown, ArrowUpRight } from "./ui/Marks";
import { Dot } from "./ui/SectionHeader";
import { EYEBROW_FROM, EYEBROW_TILT, eyebrowPill } from "./ui/SectionLabel";

/**
 * THE HERO — a scroll-driven film.
 * ------------------------------------------------------------------
 * The section is several screens tall; its stage sticks to the viewport
 * while you scroll through it, and the scroll position *is* the playhead:
 *
 *   0.00–0.12  the film already fills the screen; the headline over it lifts away
 *   0.10–0.76  the film scrubs from first frame to last
 *   0.80–0.88  a white card grows out from a square framing Mark's face
 *   0.84–0.96  the bio writes itself in, then the signature
 *
 * Reduced motion: no pin, no scrubbing — the headline over a still of the
 * last frame, Mark facing the camera.
 */

const VIDEO = { w: 1280, h: 720 };
/** Where Mark's face sits in the last frame, as a fraction of the frame. */
const FACE = { x: 0.4925, y: 0.31 };
/** Side of the face window, as a fraction of the rendered frame height. */
const WINDOW = 0.46;
/** Height kept clear for the fixed navbar (76px) plus breathing room. */
const NAV_CLEAR = 96;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const range = (p: number, from: number, to: number) => clamp01((p - from) / (to - from));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const bio = [
  "I’m a UX and product designer, and I started The Mark to work closely with founders and teams — turning ideas and messy processes into products that feel simple to use, from the first chat to the final screen.",
];

type Geometry = {
  pad: number;
  /** Photo window: its width is also the text column's width. */
  w: number;
  h: number;
  left: number;
  top: number;
};

/** Where Mark's face lands for a stage of this size (object-fit: cover). */
function facePoint(vw: number, vh: number) {
  const scale = Math.max(vw / VIDEO.w, vh / VIDEO.h);
  const rw = VIDEO.w * scale;
  const rh = VIDEO.h * scale;
  return {
    fx: (vw - rw) / 2 + FACE.x * rw,
    fy: (vh - rh) / 2 + FACE.y * rh,
  };
}

/**
 * Lay the card out as one column — face window on top, words underneath —
 * with the same padding on every side and between the two. The window stays
 * centred on the face; it gets as tall as the room above and below allows.
 */
function measure(
  vw: number,
  vh: number,
  textHeightAt: (width: number) => number
): Geometry {
  const { fx, fy } = facePoint(vw, vh);
  const pad = vw >= 1024 ? 24 : 16;

  let w = Math.round(Math.min(420, vw - 2 * pad - 24));
  const fit = (width: number) => {
    const textH = textHeightAt(width);
    const above = 2 * (fy - pad - NAV_CLEAR);
    const below = 2 * (vh - 16 - fy - pad - textH - pad);
    return Math.round(Math.max(120, Math.min(width, above, below)));
  };

  let h = fit(w);
  /* Never thinner than 2:1 — narrow the card rather than squash the face. */
  if (h < w * 0.5) {
    w = Math.max(240, Math.round(h * 2));
    h = fit(w);
  }

  let left = fx - w / 2 - pad;
  left = Math.min(Math.max(left, 8), vw - w - 2 * pad - 8);
  const top = Math.max(fy - h / 2 - pad, 8);

  return { pad, w, h, left, top };
}

export function Hero() {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const filmRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const sigRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });

  /* ---------- lay the card out around the face ---------- */
  const layout = useCallback(() => {
    const film = filmRef.current;
    const card = cardRef.current;
    const win = windowRef.current;
    const text = textRef.current;
    if (!film || !card || !win || !text) return;
    const g = measure(film.clientWidth, film.clientHeight, (width) => {
      text.style.width = `${width}px`;
      return text.offsetHeight;
    });
    card.style.left = `${g.left}px`;
    card.style.top = `${g.top}px`;
    card.style.padding = `${g.pad}px`;
    card.style.gap = `${g.pad}px`;
    win.style.width = `${g.w}px`;
    win.style.height = `${g.h}px`;
    text.style.width = `${g.w}px`;
    card.dataset.w = String(g.w);
    card.dataset.h = String(g.h);
    card.dataset.pad = String(g.pad);
  }, []);

  /* ---------- draw one scroll position ---------- */
  const draw = useCallback((p: number) => {
    const intro = introRef.current;
    const shade = shadeRef.current;
    const card = cardRef.current;
    const sig = sigRef.current;
    if (!intro || !shade || !card || !sig) return;

    /* headline lifts away */
    const lift = range(p, 0.02, 0.12);
    intro.style.opacity = String(1 - lift);
    intro.style.transform = `translateY(${-48 * ease(range(p, 0, 0.14))}px)`;
    intro.style.pointerEvents = lift > 0.5 ? "none" : "";

    shade.style.opacity = String(1 - lift);

    /* the card grows out of the face window */
    const w = Number(card.dataset.w || 0);
    const h = Number(card.dataset.h || 0);
    const pad = Number(card.dataset.pad || 0);
    const r = ease(range(p, 0.8, 0.88));
    const cw = card.offsetWidth;
    const ch = card.offsetHeight;
    card.style.opacity = r > 0 ? "1" : "0";
    card.style.clipPath = `inset(${lerp(pad, 0, r)}px ${lerp(cw - pad - w, 0, r)}px ${lerp(
      ch - pad - h,
      0,
      r
    )}px ${lerp(pad, 0, r)}px round ${lerp(4, 14, r)}px)`;

    /* bio lines settle in, one after another */
    card.querySelectorAll<HTMLElement>("[data-line]").forEach((el, i) => {
      const k = ease(range(p, 0.84 + i * 0.018, 0.89 + i * 0.018));
      el.style.opacity = String(k);
      el.style.transform = `translateY(${(1 - k) * 14}px)`;
    });

    /* and the signature is written */
    const written = range(p, 0.9, 0.96);
    sig.style.clipPath = `inset(-20% ${(1 - written) * 100}% -20% 0)`;
  }, []);

  /* ---------- the film follows the scroll ---------- */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    layout();
    const ro = new ResizeObserver(layout);
    if (filmRef.current) ro.observe(filmRef.current);

    if (reduced) {
      /* still: headline over the last frame, Mark facing the camera */
      const toEnd = () => {
        video.currentTime = Math.max(0, video.duration - 0.04);
      };
      if (video.readyState >= 1) toEnd();
      else video.addEventListener("loadedmetadata", toEnd, { once: true });
      return () => ro.disconnect();
    }

    /* iOS only paints seeked frames once a video has played. */
    const unlock = () => {
      video
        .play()
        .then(() => video.pause())
        .catch(() => {});
    };
    window.addEventListener("touchstart", unlock, { once: true, passive: true });

    let raf = 0;
    let shown = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const p = scrollYProgress.get();
      draw(p);
      if (!video.duration || video.seeking) return;
      const target = range(p, 0.1, 0.76) * (video.duration - 0.04);
      /* ease toward the target so fast flicks still read as motion, not jumps */
      const next = shown < 0 ? target : shown + (target - shown) * 0.35;
      if (Math.abs(next - video.currentTime) > 1 / 60) {
        video.currentTime = next;
      }
      shown = next;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("touchstart", unlock);
    };
  }, [reduced, scrollYProgress, layout, draw]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduced ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: easeOutExpo, delay: reduced ? 0 : delay },
  });

  return (
    <section
      data-nav="dark"
      id="top"
      ref={wrapRef}
      className={`relative bg-ink ${reduced ? "" : "h-[440svh]"}`}
      aria-labelledby="hero-title"
    >
      <div
        ref={stageRef}
        className={`${reduced ? "relative" : "sticky top-0"} h-[100svh] overflow-hidden`}
      >
        {/* ---------- film ---------- */}
        <div
          ref={filmRef}
          className="absolute inset-0 bg-ink"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            src={asset("/video/mark-at-desk.mp4")}
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
          />

          {/* ---------- the bio card: a print with the face cut through it ---------- */}
          <div
            ref={cardRef}
            role="group"
            className="absolute flex flex-col overflow-hidden text-ink"
            style={{ opacity: 0 }}
            aria-labelledby="bio-title"
          >
            {/* The window: transparent, its shadow is the card around it. */}
            <div
              ref={windowRef}
              aria-hidden="true"
              className="relative shrink-0 rounded-[6px] shadow-[0_0_0_200vmax_#fbf9f4]"
            >
              <span className="absolute -inset-px rounded-[7px] ring-1 ring-ink/10" />
            </div>

            <div ref={textRef} className="relative text-center">
              <p data-line className="text-[0.875rem] font-medium text-ink-3">
                Founder &amp; lead designer
              </p>
              <h2
                id="bio-title"
                data-line
                className="mt-2 font-display text-[clamp(1.75rem,2.4vw,2.25rem)] font-bold leading-[1.05] tracking-[-0.03em]"
              >
                Hello, I&rsquo;m Mark.
              </h2>
              {bio.map((line) => (
                <p
                  key={line}
                  data-line
                  className="mx-auto mt-3 max-w-[38ch] text-[0.9375rem] leading-[1.6] text-ink-2"
                >
                  {line}
                </p>
              ))}

              <div data-line className="mt-5 flex justify-center">
                <div
                  ref={sigRef}
                  className="font-signature text-[clamp(2.5rem,3.4vw,3.25rem)] leading-none text-ink"
                >
                  Mark Amir
                  <span
                    aria-hidden="true"
                    className="dot-mark bg-mark"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* keeps the headline legible over the film; fades with it */}
        <div
          ref={shadeRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/10"
        />

        {/* ---------- headline ---------- */}
        <div
          ref={introRef}
          className="container-mark absolute inset-x-0 bottom-0 z-10 grid gap-y-8 pb-10 text-paper will-change-transform md:pb-14 lg:grid-cols-12 lg:items-end lg:gap-x-10 lg:pb-16"
        >
          <div className="lg:col-span-7">
            <motion.p
              initial={{
                opacity: 0,
                y: reduced ? 0 : 16,
                rotate: reduced ? EYEBROW_TILT : EYEBROW_FROM,
                scale: reduced ? 1 : 0.8,
              }}
              animate={{ opacity: 1, y: 0, rotate: EYEBROW_TILT, scale: 1 }}
              transition={{
                opacity: { duration: 0.3, delay: reduced ? 0 : 0.05 },
                default: { type: "spring", stiffness: 170, damping: 13, delay: reduced ? 0 : 0.05 },
              }}
              className={eyebrowPill(true)}
            >
              UX &amp; product design studio
            </motion.p>
            <motion.h1
              {...rise(0.12)}
              id="hero-title"
              className="display-condensed max-w-[13ch] text-[clamp(3rem,7vw,6.75rem)] text-paper"
            >
              Good ideas deserve great design
              <Dot at={0} />
            </motion.h1>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <motion.p
              {...rise(0.22)}
              className="max-w-[42ch] text-base leading-[1.6] text-paper/80 md:text-lg"
            >
              We turn ideas, messy flows and ambitious plans into websites and
              apps people actually enjoy using.
            </motion.p>
            <motion.div {...rise(0.3)} className="mt-6 flex flex-wrap gap-3">
              <MarkButton href="#lets-talk" size="lg" className="w-full sm:w-auto">
                Book a 30-min call
                <ArrowUpRight className="size-4" />
              </MarkButton>
              <MarkButton
                href="#work"
                variant="outline"
                size="lg"
                className="w-full border-paper/50! text-paper! hover:border-mark! sm:w-auto"
              >
                See the work
                <ArrowDown className="size-4" />
              </MarkButton>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
