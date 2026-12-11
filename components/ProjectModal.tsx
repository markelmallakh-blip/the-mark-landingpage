"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getNextProject, getProject, projects, type Project } from "@/lib/projects";
import { easeOutExpo } from "@/lib/motion";
import { ArrowRight, ArrowUpRight, Close } from "./ui/Marks";
import { BrowserFrame, PhoneFrame } from "./ui/Mockups";

/* ============================================================
   Small pieces
   ============================================================ */

/** Light or dark text for a given background — brand colours vary a lot. */
function onColour(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? "#0b0d1f" : "#ffffff";
}

/** A hand-drawn arrow with a scribbled note — the designer talking. */
function Note({
  children,
  className = "",
  flip = false,
  color,
}: {
  children: React.ReactNode;
  className?: string;
  flip?: boolean;
  color?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-end gap-1 ${flip ? "flex-row-reverse" : ""} ${className}`}
      style={color ? { color } : undefined}
    >
      <span className="font-signature text-[1.9rem] leading-none md:text-[2.3rem]">{children}</span>
      <svg
        viewBox="0 0 60 50"
        className={`mb-3 h-9 w-11 shrink-0 ${flip ? "-scale-x-100" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M4 6c14 2 30 10 38 30" />
        <path d="M33 31l9 6 3-11" />
      </svg>
    </div>
  );
}

/** Section label: a dot, a number, a name — then a short headline. */
function Heading({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <div>
      <p className="flex items-center gap-3 text-[0.875rem] text-ink-3">
        <span className="font-mono text-mark">{n}</span>
        <span className="h-px w-6 bg-line-strong" />
        {label}
      </p>
      <h3 className="mt-4 max-w-[22ch] font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.05] tracking-[-0.03em]">
        {title}
      </h3>
    </div>
  );
}

const body = "text-[1.0625rem] leading-[1.65] text-ink-2 md:text-lg";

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
  const host = project.url
    ? project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : undefined;
  const [lead, ...restPages] = project.pages;

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.slug, scroller]);

  return (
    <article className="pb-16">
      {/* ---------- intro ---------- */}
      <header className="px-5 pt-8 sm:px-8 md:px-12 md:pt-10">
        <h2
          id="case-study-title"
          className="font-display text-[clamp(2.75rem,6.4vw,5.75rem)] font-bold leading-[0.92] tracking-[-0.045em]"
        >
          {project.name}
        </h2>
        <p className="mt-5 max-w-[34ch] text-xl leading-[1.35] text-ink-2 md:text-[1.625rem]">
          {project.tagline}.
        </p>

        <dl className="mt-8 flex flex-wrap gap-2">
          {[
            ["Industry", project.industry],
            ["Market", project.location.replace(/\s*\(.*\)$/, "")],
            ["Platform", project.platform],
            ["Language", project.language.replace(/\s*\(.*\)$/, "")],
          ]
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline gap-2 rounded-full bg-paper-2 px-4 py-2 text-[0.875rem]"
              >
                <dt className="text-ink-3">{k}</dt>
                <dd className="font-medium text-ink">{v}</dd>
              </div>
            ))}
        </dl>
      </header>

      {/* ---------- stage: the client's colour, the product on it ---------- */}
      <div className="mt-8 px-3 sm:px-5 md:mt-10 md:px-8">
        <div
          className="relative isolate overflow-hidden rounded-[1.25rem] px-[5%] pb-[7%] pt-[6%] md:rounded-[1.75rem]"
          style={{ backgroundColor: brand }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(90%_70%_at_30%_0%,rgba(255,255,255,0.25),transparent_65%)]"
          />
          <div className={project.mobile[0] ? "md:w-[82%]" : "mx-auto md:w-[90%]"}>
            <BrowserFrame src={project.cover.src} alt={project.cover.alt} url={host} priority />
          </div>
          {project.mobile[0] && (
            <div className="absolute bottom-[5%] right-[4%] w-[24%] md:w-[19%]">
              <PhoneFrame src={project.mobile[0].src} alt={project.mobile[0].alt} />
            </div>
          )}
        </div>
      </div>

      <div className="space-y-20 px-5 pt-16 sm:px-8 md:space-y-28 md:px-12 md:pt-24">
        {/* ---------- the brief ---------- */}
        <section className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <Heading n="01" label="The client" title="Who it’s for" />
            <p className={`mt-5 ${body}`}>{project.overview}</p>
          </div>
          <div>
            <Heading n="02" label="The problem" title="What had to be solved" />
            <p className={`mt-5 ${body}`}>{project.challenge}</p>
          </div>
        </section>

        {/* ---------- approach ---------- */}
        <section>
          <Heading n="03" label="Our approach" title="How we shaped it" />
          <p className={`mt-5 max-w-[64ch] ${body}`}>{project.approach}</p>

          {project.highlights.length > 0 && (
            <ol className="mt-10 grid gap-3 sm:grid-cols-2">
              {project.highlights.map((h, i) => (
                <li
                  key={h}
                  className="flex items-start gap-4 rounded-mark-lg border border-line p-5 sm:[&:last-child:nth-child(odd)]:col-span-2"
                >
                  <span
                    className="grid size-8 shrink-0 place-items-center rounded-full font-mono text-[0.75rem] font-medium"
                    style={{ backgroundColor: brand, color: ink }}
                  >
                    {i + 1}
                  </span>
                  <span className="pt-1 text-[0.9375rem] leading-[1.45] text-ink">{h}</span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>

      {/* ---------- the whole homepage ---------- */}
      {project.full && (
        <figure className="mt-20 px-3 sm:px-5 md:mt-28 md:px-8">
          <div className="relative rounded-[1.25rem] bg-paper-2 px-[5%] pb-[6%] pt-[7%] md:rounded-[1.75rem]">
            <Note className="absolute left-[5%] top-[1.5%] hidden text-ink-2 sm:flex" color="var(--color-ink-2)">
              hover to scroll the whole page
            </Note>
            <BrowserFrame
              src={project.full.src}
              alt={project.full.alt}
              url={host}
              scroll
              ratio="16 / 10"
            />
          </div>
          <figcaption className="mt-3 px-2 text-[0.875rem] text-ink-3">
            {project.name} homepage, top to bottom
          </figcaption>
        </figure>
      )}

      {/* ---------- inner pages ---------- */}
      {(lead || project.fulls.length > 0) && (
        <section className="mt-20 px-5 sm:px-8 md:mt-28 md:px-12">
          <Heading n="04" label="Inside" title="The pages that do the work" />
          <div className="mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-2">
            {lead && (
              <figure className="sm:col-span-2">
                <BrowserFrame src={lead.src} alt={lead.alt} url={host} />
                <figcaption className="mt-3 text-[0.875rem] text-ink-3">{lead.label}</figcaption>
              </figure>
            )}
            {[...restPages.map((p) => ({ ...p, scroll: false })), ...project.fulls.map((p) => ({ ...p, scroll: true }))].map(
              (p, i, all) => (
                <figure
                  key={p.src}
                  className={all.length % 2 && i === all.length - 1 ? "sm:col-span-2" : ""}
                >
                  <BrowserFrame src={p.src} alt={p.alt} scroll={p.scroll} />
                  <figcaption className="mt-3 text-[0.875rem] text-ink-3">
                    {p.label}
                    {p.scroll && " · hover to scroll"}
                  </figcaption>
                </figure>
              )
            )}
          </div>
        </section>
      )}

      {/* ---------- look and feel ---------- */}
      <section className="mt-20 grid gap-10 px-5 sm:px-8 md:mt-28 md:grid-cols-12 md:px-12">
        <div className="md:col-span-6">
          <Heading n="05" label="Look and feel" title="A look that’s theirs, not a template" />
          <p className={`mt-5 ${body}`}>{project.visual}</p>
        </div>
        <ul className="grid grid-cols-3 gap-3 self-end md:col-span-6">
          {(["primary", "accent", "background"] as const).map((k) => (
            <li key={k} className="overflow-hidden rounded-mark-lg border border-line">
              <span className="block aspect-[3/4]" style={{ backgroundColor: project.brand[k] }} />
              <span className="block px-3 py-2.5">
                <span className="block text-[0.75rem] capitalize text-ink-3">{k}</span>
                <span className="block font-mono text-[0.8125rem] uppercase text-ink">
                  {project.brand[k]}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- on the phone ---------- */}
      {project.mobile.length > 0 && (
        <figure className="mt-20 px-3 sm:px-5 md:mt-28 md:px-8">
          <div
            className="relative isolate overflow-hidden rounded-[1.25rem] px-5 pb-12 pt-16 md:rounded-[1.75rem] md:pb-20 md:pt-20"
            style={{ backgroundColor: brand }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_100%,rgba(255,255,255,0.22),transparent_70%)]"
            />
            <p
              className="absolute left-5 top-5 text-[0.875rem] font-medium md:left-8 md:top-7"
              style={{ color: ink, opacity: 0.8 }}
            >
              On the phone
            </p>
            <div className="flex items-start justify-center gap-4 md:gap-12">
              {project.mobile.map((m, i) => (
                <div key={m.src} className={`w-[44%] max-w-[16.5rem] ${i % 2 ? "mt-12 md:mt-20" : ""}`}>
                  <PhoneFrame src={m.src} alt={m.alt} />
                  <p className="mt-4 text-center text-[0.8125rem]" style={{ color: ink, opacity: 0.8 }}>
                    {m.label.replace(/\s*\(mobile\)/i, "")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </figure>
      )}

      {/* ---------- what we did + live link ---------- */}
      <section className="mt-20 flex flex-col gap-6 border-t border-line px-5 pt-10 sm:px-8 md:mt-28 md:flex-row md:items-end md:justify-between md:px-12">
        <div>
          <p className="text-[0.875rem] text-ink-3">What we did</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.services.map((s) => (
              <li key={s} className="rounded-full border border-line-strong px-3.5 py-1.5 text-[0.875rem]">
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
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-ink px-5 py-3 text-[0.9375rem] font-medium text-paper transition-colors hover:bg-mark md:self-auto"
          >
            Visit the live site
            <ArrowUpRight className="size-4" />
          </a>
        )}
      </section>

      {/* ---------- next ---------- */}
      <div className="mt-14 px-3 sm:px-5 md:px-8">
        <button
          type="button"
          onClick={() => onNext(next.slug)}
          data-cursor-target="view"
          className="group relative isolate block w-full overflow-hidden rounded-[1.25rem] text-left md:rounded-[1.75rem]"
          style={{ backgroundColor: next.brand.primary, color: onColour(next.brand.primary) }}
        >
          <div className="grid items-end gap-6 p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-6">
              <span className="text-[0.875rem] opacity-75">Next project</span>
              <p className="mt-2 flex items-center gap-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.035em]">
                {next.name}
                <ArrowRight className="size-7 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2" />
              </p>
              <p className="mt-3 opacity-75">{next.tagline}</p>
            </div>
            <div className="-mb-16 md:col-span-6 md:-mb-24">
              <BrowserFrame
                src={next.cover.src}
                alt=""
                className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3"
              />
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 px-2 text-[0.9375rem] text-ink-3 underline underline-offset-4 transition-colors hover:text-ink"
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
            className="absolute inset-y-0 right-0 flex w-full flex-col bg-paper shadow-[-30px_0_80px_-30px_rgba(11,13,31,0.5)] md:w-[min(76rem,92vw)] md:rounded-l-[1.75rem] md:overflow-hidden"
            initial={{ x: reduced ? 0 : "100%", opacity: reduced ? 0 : 1 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: reduced ? 0 : "100%", opacity: reduced ? 0 : 1 }}
            transition={{ duration: reduced ? 0.2 : 0.6, ease: easeOutExpo }}
          >
            {/* Top bar: where you are, step between projects, close. */}
            <div
              className={`relative z-20 flex h-16 shrink-0 items-center justify-between gap-4 bg-paper/90 px-4 backdrop-blur-md transition-[border-color] sm:px-6 md:px-8 ${
                scrolled ? "border-b border-line" : "border-b border-transparent"
              }`}
            >
              <p className="flex min-w-0 items-center gap-3 text-[0.875rem]">
                <span className="font-mono text-ink-3">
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
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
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
