"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  getNextProject,
  getProject,
  projects,
  type Project,
  type Shot,
} from "@/lib/projects";
import { easeOutExpo } from "@/lib/motion";
import { asset } from "@/lib/site";
import { ArrowRight, ArrowUpRight, Close } from "./ui/Marks";
import { BrowserFrame, LaptopFrame, PhoneFrame } from "./ui/Mockups";

/* ============================================================
   Small pieces
   ============================================================ */

const luminance = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

/** Light or dark text for a given background — brand colours vary a lot. */
const onColour = (hex: string) => (luminance(hex) > 0.62 ? "#0b0d1f" : "#ffffff");

/** Gutters shared by every chapter, so text lines up down the whole drawer. */
const gutter = "px-5 sm:px-8 md:px-14";

const chapterTitle =
  "font-display text-[clamp(1.625rem,2.6vw,2.375rem)] font-semibold leading-[1.08] tracking-[-0.03em]";

const body = "text-[1.0625rem] leading-[1.65] text-ink-2";

/**
 * The whole homepage in one window. The window pins while you scroll, and the
 * page travels inside it — reading the design the way a visitor would.
 */
function PinnedHomepage({
  shot,
  host,
  name,
  scroller,
}: {
  shot: Shot;
  host?: string;
  name: string;
  scroller: React.RefObject<HTMLDivElement | null>;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    container: scroller,
    target: ref,
    offset: ["start start", "end end"],
  });
  // top: 100% + translateY(-100%) lands the page's last pixel on the window's.
  const top = useTransform(scrollYProgress, (v) => `${v * 100}%`);
  const y = useTransform(scrollYProgress, (v) => `${-v * 100}%`);
  const bar = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  return (
    <figure ref={ref} className={`relative bg-ink text-paper ${reduced ? "" : "h-[280vh]"}`}>
      <div
        className={`flex flex-col justify-center gap-5 py-8 [--window:4/5] sm:[--window:16/10] ${gutter} ${
          reduced ? "" : "sticky top-0 h-[calc(100dvh-4rem)]"
        }`}
      >
        <figcaption className="mx-auto flex w-full max-w-[calc((100dvh-15rem)*1.6)] items-center justify-between gap-6 text-[0.875rem] text-paper/60">
          <span>{name} homepage, top to bottom</span>
          {!reduced && (
            <span className="h-0.5 w-24 overflow-hidden rounded-full bg-paper/15" aria-hidden="true">
              <motion.span className="block h-full origin-left bg-paper" style={{ scaleX: bar }} />
            </span>
          )}
        </figcaption>
        <BrowserFrame
          shot={shot}
          url={host}
          className="mx-auto w-full max-w-[calc((100dvh-15rem)*1.6)]"
          scroll={Boolean(reduced)}
          ratio="var(--window)"
          screen={
            reduced ? undefined : (
              <motion.img
                src={asset(shot.src)}
                alt={shot.alt}
                width={shot.w}
                height={shot.h}
                decoding="async"
                style={{ top, y }}
                className="absolute inset-x-0 w-full will-change-transform"
              />
            )
          }
        />
      </div>
    </figure>
  );
}

/** Close-ups cut from the homepage, big enough to read the craft. */
function Details({ shot, name }: { shot: Shot; name: string }) {
  // Four stops down the page, clear of the header and the footer, in a zigzag.
  const stops = [
    { at: 15, cell: "md:col-span-7", shape: "aspect-[16/11]" },
    { at: 36, cell: "md:col-span-5 md:mt-24", shape: "aspect-[4/5] md:aspect-[5/6]" },
    { at: 57, cell: "hidden md:block md:col-span-5 md:-mt-24", shape: "aspect-[5/6]" },
    { at: 78, cell: "hidden md:block md:col-span-7", shape: "aspect-[16/11]" },
  ];
  return (
    <ul className="grid gap-5 md:grid-cols-12 md:gap-6">
      {stops.map((s, i) => (
        <li key={s.at} className={s.cell}>
          <div
            className={`overflow-hidden rounded-mark bg-paper shadow-[0_0_0_1px_rgba(11,13,31,0.07),0_12px_24px_-8px_rgba(11,13,31,0.14),0_40px_64px_-24px_rgba(11,13,31,0.22)] ${s.shape}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(shot.src)}
              alt={`${name} homepage, close-up ${i + 1} of ${stops.length}`}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
              style={{ objectPosition: `50% ${s.at}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ============================================================
   The case study
   ============================================================ */

function CaseStudy({
  project,
  scroller,
  onNext,
  onClose,
}: {
  project: Project;
  scroller: React.RefObject<HTMLDivElement | null>;
  onNext: (slug: string) => void;
  onClose: () => void;
}) {
  const next = getNextProject(project.slug);
  const brand = project.brand.primary;
  const ink = onColour(brand);
  // A wash of the client's colour, for the chapters that sit between the bold ones.
  const wash = `color-mix(in srgb, ${brand} 9%, #ffffff)`;
  const host = project.url
    ? project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : undefined;
  const phone = project.mobile[0];
  const inner = [
    ...project.pages.map((p) => ({ shot: p, scroll: false })),
    ...project.fulls.map((p) => ({ shot: p, scroll: true })),
  ];
  const facts = [
    ["Industry", project.industry],
    ["Market", project.location.replace(/\s*\(.*\)$/, "")],
    ["Platform", project.platform],
    ["Language", project.language.replace(/\s*\(.*\)$/, "")],
  ].filter(([, v]) => v);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.slug, scroller]);

  return (
    <article>
      {/* ---------- cover: the client's colour, the product on it ---------- */}
      <header
        className="relative isolate overflow-hidden"
        style={{ backgroundColor: brand, color: ink }}
      >
        <div className={`${gutter} pt-10 md:pt-16`}>
          <h2
            id="case-study-title"
            className="display-condensed text-[clamp(3rem,8.4vw,7.5rem)]"
          >
            {project.name}
          </h2>
          <div className="mt-6 grid gap-x-10 gap-y-8 md:mt-8 md:grid-cols-12 md:items-end">
            <p className="max-w-[30ch] text-xl leading-[1.35] opacity-90 md:col-span-5 md:text-2xl">
              {project.tagline}.
            </p>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 text-[0.9375rem] md:col-span-7 lg:grid-cols-4">
              {facts.map(([k, v]) => (
                <div key={k} className="border-t border-current/25 pt-3">
                  <dt className="opacity-70">{k}</dt>
                  <dd className="mt-1 font-medium leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="relative mx-auto mt-12 w-[92%] max-w-[72rem] pb-[4%] md:mt-16">
          <LaptopFrame shot={project.cover} priority />
          {phone && (
            <div className="absolute bottom-[3%] right-0 w-[17%]">
              <PhoneFrame shot={phone} />
            </div>
          )}
        </div>
      </header>

      {/* ---------- the brief ---------- */}
      <div className={gutter}>
        <section className="grid gap-x-16 gap-y-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h3 className={chapterTitle}>Who it&rsquo;s for</h3>
            <p className={`mt-5 max-w-[60ch] ${body}`}>{project.overview}</p>
          </div>
          <div>
            <h3 className={chapterTitle}>What had to be solved</h3>
            <p className={`mt-5 max-w-[60ch] ${body}`}>{project.challenge}</p>
          </div>
        </section>

        <section className="grid gap-x-16 gap-y-10 border-t border-line py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <h3 className={chapterTitle}>How we shaped it</h3>
            <p className={`mt-5 max-w-[62ch] ${body}`}>{project.approach}</p>
          </div>
          {project.highlights.length > 0 && (
            <ul className="self-start border-b border-line md:col-span-5">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="flex gap-4 border-t border-line py-4 text-[0.9375rem] font-medium leading-[1.45]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.45em] size-2 shrink-0 rounded-full"
                    style={{ backgroundColor: luminance(brand) > 0.85 ? "#0b0d1f" : brand }}
                  />
                  {h}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* ---------- the whole homepage ---------- */}
      {project.full && (
        <PinnedHomepage shot={project.full} host={host} name={project.name} scroller={scroller} />
      )}

      {/* ---------- close-ups ---------- */}
      {project.full && (
        <section className={`${gutter} py-16 md:py-24`} style={{ backgroundColor: wash }}>
          <h3 className={`max-w-[20ch] ${chapterTitle}`}>A closer look</h3>
          <div className="mt-10 md:mt-14">
            <Details shot={project.full} name={project.name} />
          </div>
        </section>
      )}

      {/* ---------- inner pages ---------- */}
      {inner.length > 0 && (
        <section className={`${gutter} py-16 md:py-24`}>
          <h3 className={`max-w-[20ch] ${chapterTitle}`}>The pages that do the work</h3>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-14">
            {inner.map(({ shot, scroll }, i) => (
              <figure
                key={shot.src}
                className={
                  i === 0 || (i === inner.length - 1 && inner.length % 2 === 0) ? "sm:col-span-2" : ""
                }
              >
                <BrowserFrame shot={shot} url={i === 0 ? host : undefined} scroll={scroll} />
                <figcaption className="mt-4 text-[0.875rem] text-ink-3">
                  {shot.label}
                  {scroll && ", hover to scroll the page"}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* ---------- on the phone ---------- */}
      {project.mobile.length > 0 && (
        <section
          className={`relative isolate overflow-hidden ${gutter} pt-16 md:pt-24`}
          style={{ backgroundColor: brand, color: ink }}
        >
          <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-10">
            <div className="md:col-span-4">
              <h3 className={chapterTitle}>On the phone</h3>
              <ul className="mt-6 border-b border-current/25 text-[0.9375rem]">
                {project.mobile.map((m) => (
                  <li key={m.src} className="border-t border-current/25 py-3 opacity-90">
                    {m.label.replace(/\s*\(mobile\)/i, "")}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-start justify-center gap-5 md:col-span-8 md:gap-12">
              {project.mobile.map((m, i) => (
                <div
                  key={m.src}
                  className={`w-[44%] max-w-[17rem] ${i % 2 ? "mt-14 md:mt-24" : ""} -mb-[12%] md:-mb-[8%]`}
                >
                  <PhoneFrame shot={m} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- look and feel ---------- */}
      <section className={`${gutter} grid gap-10 py-16 md:grid-cols-12 md:gap-x-16 md:py-24`}>
        <div className="md:col-span-5">
          <h3 className={chapterTitle}>A look that&rsquo;s theirs</h3>
          <p className={`mt-5 max-w-[56ch] ${body}`}>{project.visual}</p>
        </div>
        <ul className="flex h-56 self-end overflow-hidden rounded-mark shadow-[0_0_0_1px_rgba(11,13,31,0.09)] md:col-span-7 md:h-72">
          {(["primary", "accent", "background"] as const).map((k, i) => (
            <li
              key={k}
              className={`flex flex-col justify-end p-4 md:p-5 ${i === 0 ? "flex-[2.4]" : "flex-1"}`}
              style={{ backgroundColor: project.brand[k], color: onColour(project.brand[k]) }}
            >
              <span className="text-[0.8125rem] capitalize opacity-75">{k}</span>
              <span className="text-[0.9375rem] font-medium uppercase tabular-nums">
                {project.brand[k]}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- what we did + live link ---------- */}
      <section
        className={`${gutter} flex flex-col gap-6 border-t border-line py-10 md:flex-row md:items-end md:justify-between`}
      >
        <div>
          <h3 className="text-[0.9375rem] font-medium text-ink-3">What we did</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.services.map((s) => (
              <li key={s} className="rounded-[0.375rem] border border-line-strong px-3 py-1.5 text-[0.875rem]">
                {s}
              </li>
            ))}
          </ul>
        </div>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-[0.5rem] bg-ink px-5 py-3 text-[0.9375rem] font-medium text-paper transition-colors hover:bg-mark md:self-auto"
          >
            Visit the live site
            <ArrowUpRight className="size-4" />
          </a>
        )}
      </section>

      {/* ---------- next ---------- */}
      <button
        type="button"
        onClick={() => onNext(next.slug)}
        data-cursor-target="view"
        className="group relative isolate block w-full overflow-hidden text-left"
        style={{ backgroundColor: next.brand.primary, color: onColour(next.brand.primary) }}
      >
        <div className={`${gutter} grid items-end gap-x-10 gap-y-8 pt-14 md:grid-cols-12 md:pt-20`}>
          <div className="md:col-span-5 md:pb-20">
            <span className="text-[0.9375rem] opacity-75">Next project</span>
            <p className="display-condensed mt-3 flex items-center gap-4 text-[clamp(2.5rem,5.4vw,4.75rem)]">
              {next.name}
              <ArrowRight className="size-8 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2" />
            </p>
            <p className="mt-4 max-w-[36ch] opacity-80">{next.tagline}</p>
          </div>
          <div className="-mb-[10%] md:col-span-7">
            <BrowserFrame
              shot={next.cover}
              className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3"
            />
          </div>
        </div>
      </button>

      <div className={`${gutter} py-6`}>
        <button
          type="button"
          onClick={onClose}
          className="text-[0.9375rem] text-ink-3 underline underline-offset-4 transition-colors hover:text-ink"
        >
          Back to all work
        </button>
      </div>
    </article>
  );
}

/* ============================================================
   The drawer
   ============================================================ */

export function ProjectModal({
  slug,
  onClose,
  onNavigate,
}: {
  slug: string | null;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const project = slug ? getProject(slug) : undefined;
  const open = Boolean(project);
  const index = project ? projects.findIndex((p) => p.slug === project.slug) : -1;
  const prev = index >= 0 ? projects[(index - 1 + projects.length) % projects.length] : undefined;

  useEffect(() => setMounted(true), []);
  useEffect(() => setScrolled(false), [slug]);

  /* Escape closes, arrows step through projects, Tab stays inside. */
  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!open || !project) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      const typing = (e.target as HTMLElement)?.closest("input, textarea, select");
      if (!typing && e.key === "ArrowRight") onNavigate(getNextProject(project.slug).slug);
      if (!typing && e.key === "ArrowLeft" && prev) onNavigate(prev.slug);
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    },
    [open, project, prev, onClose, onNavigate]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", onKeyDown);
    document.body.dataset.scrollLocked = "true";
    const t = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 80);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      delete document.body.dataset.scrollLocked;
      window.clearTimeout(t);
    };
  }, [open, onKeyDown]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div key="drawer" className="fixed inset-0 z-[150]">
          <motion.div
            className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="absolute inset-y-0 right-0 flex w-full flex-col bg-paper shadow-[-30px_0_80px_-30px_rgba(11,13,31,0.5)] md:w-[min(96rem,94vw)]"
            initial={{ x: reduced ? 0 : "100%", opacity: reduced ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduced ? 0 : "100%", opacity: reduced ? 0 : 1 }}
            transition={{ duration: reduced ? 0.2 : 0.6, ease: easeOutExpo }}
          >
            {/* Top bar: where you are, step between projects, close. */}
            <div
              className={`relative z-20 flex h-16 shrink-0 items-center justify-between gap-4 bg-paper/90 px-4 backdrop-blur-md transition-[border-color] sm:px-8 md:px-14 ${
                scrolled ? "border-b border-line" : "border-b border-transparent"
              }`}
            >
              <p className="flex min-w-0 items-center gap-3 text-[0.875rem]">
                <span className="tabular-nums text-ink-3">
                  {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
                <span
                  className={`truncate font-medium transition-opacity duration-300 ${
                    scrolled ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {project.name}
                </span>
              </p>
              <div className="flex items-center gap-2">
                {prev && (
                  <button
                    type="button"
                    onClick={() => onNavigate(prev.slug)}
                    aria-label={`Previous project: ${prev.name}`}
                    className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-ink"
                  >
                    <ArrowRight className="size-4 rotate-180" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate(getNextProject(project.slug).slug)}
                  aria-label={`Next project: ${getNextProject(project.slug).name}`}
                  className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-ink"
                >
                  <ArrowRight className="size-4" />
                </button>
                <span className="mx-1 h-6 w-px bg-line" aria-hidden="true" />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  data-cursor-target="close"
                  aria-label="Close"
                  className="grid size-10 place-items-center rounded-full bg-ink text-paper transition-colors hover:bg-mark"
                >
                  <Close className="size-4" />
                </button>
              </div>
            </div>

            <div
              ref={scrollerRef}
              onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 120)}
              className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain"
              data-modal-scroller
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, x: reduced ? 0 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reduced ? 0 : -24 }}
                  transition={{ duration: 0.3, ease: easeOutExpo }}
                >
                  <CaseStudy
                    project={project}
                    scroller={scrollerRef}
                    onNext={onNavigate}
                    onClose={onClose}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
