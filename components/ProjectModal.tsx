"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  accentVar,
  getNextProject,
  getProject,
  type Asset,
  type Project,
} from "@/lib/projects";
import { AssetView } from "./ui/AssetView";
import { ArrowRight, Close } from "./ui/Marks";
import { easeOutExpo } from "@/lib/motion";

/* ---------- building blocks ---------- */

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5 border-t border-line pt-3">
      <dt className="label-mono text-ink-3">{label}</dt>
      <dd className="text-[0.9375rem] text-ink">{value}</dd>
    </div>
  );
}

function Chapter({
  index,
  title,
  intro,
  children,
}: {
  index: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-t border-line pt-8 md:pt-12">
      <div className="grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="label-mono text-ink-3">
            {index} — {title}
          </p>
        </div>
        <div className="md:col-span-8">
          {intro && (
            <p className="max-w-[62ch] text-lg leading-[1.55] text-ink-2 md:text-xl">
              {intro}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

function Gallery({
  assets,
  project,
  offset = 0,
}: {
  assets: Asset[];
  project: Project;
  offset?: number;
}) {
  if (!assets.length) return null;
  return (
    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5">
      {assets.map((asset, i) => (
        <figure
          key={`${asset.alt}-${i}`}
          className={asset.span === "full" ? "sm:col-span-2" : ""}
        >
          <div className="overflow-hidden rounded-mark">
            <AssetView
              asset={asset}
              accent={accentVar[project.accent]}
              seed={offset + i}
              sizes="(max-width: 640px) 100vw, 45vw"
            />
          </div>
          {asset.caption && (
            <figcaption className="label-mono mt-2.5 text-ink-3">
              {asset.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

/* ---------- the overlay ---------- */

function CaseStudy({
  project,
  onClose,
  onNext,
}: {
  project: Project;
  onClose: () => void;
  onNext: (slug: string) => void;
}) {
  const next = getNextProject(project.slug);
  const scrollerRef = useRef<HTMLDivElement>(null);

  /* A new project resets the reading position — it's a new page, in effect. */
  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [project.slug]);

  return (
    <div
      ref={scrollerRef}
      className="h-full overflow-y-auto overscroll-contain"
      data-modal-scroller
    >
      <article className="min-h-full bg-paper pb-20">
        {/* hero */}
        <header className="container-mark pt-16 md:pt-20">
          <div className="flex flex-wrap items-center gap-3">
            <span className="label-mono text-ink-3">Case study</span>
            {project.isPlaceholder && (
              <span className="label-mono rounded-full border border-line-strong px-2.5 py-1 text-ink-3">
                Placeholder content
              </span>
            )}
          </div>

          <h2
            id="case-study-title"
            className="display-lg font-display mt-5 max-w-[16ch]"
          >
            {project.name}
          </h2>

          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 md:mt-14 md:grid-cols-4 md:gap-x-8">
            <Meta label="Industry" value={project.industry} />
            <Meta label="Platform" value={project.platform} />
            <Meta label="Services" value={project.services.join(", ")} />
            <Meta label="Year" value={project.year} />
          </dl>

          <div className="mt-10 overflow-hidden rounded-mark md:mt-14 md:rounded-mark-lg">
            <AssetView
              asset={project.hero}
              accent={accentVar[project.accent]}
              seed={0}
              sizes="100vw"
              priority
            />
          </div>
        </header>

        <div className="container-mark mt-16 space-y-12 md:mt-20 md:space-y-16">
          <Chapter index="01" title="Overview" intro={project.overview} />
          <Chapter index="02" title="The challenge" intro={project.challenge} />
          <Chapter index="03" title="UX approach" intro={project.ux.intro}>
            <Gallery assets={project.ux.assets} project={project} offset={2} />
          </Chapter>
          <Chapter index="04" title="UI" intro={project.ui.intro}>
            <Gallery assets={project.ui.assets} project={project} offset={1} />
          </Chapter>
          {project.responsive && (
            <Chapter
              index="05"
              title="Responsive experience"
              intro={project.responsive.intro}
            >
              <Gallery assets={project.responsive.assets} project={project} offset={3} />
            </Chapter>
          )}
          <Chapter index="06" title="More screens">
            <Gallery assets={project.gallery} project={project} offset={5} />
          </Chapter>
        </div>

        {/* next */}
        <div className="container-mark mt-16 md:mt-24">
          <button
            type="button"
            onClick={() => onNext(next.slug)}
            data-cursor-target="view"
            className="group grid w-full items-center gap-6 rounded-mark-lg bg-ink px-6 py-10 text-left text-paper md:grid-cols-12 md:px-10 md:py-14"
          >
            <div className="md:col-span-7">
              <span className="label-mono text-paper/65">Next mark</span>
              <p className="display-md font-display mt-3 flex items-center gap-4">
                {next.name}
                <ArrowRight className="size-7 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2" />
              </p>
            </div>
            <p className="label-mono text-paper/65 md:col-span-5 md:text-right">
              {next.industry} · {next.platform}
            </p>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="mt-8 text-[0.9375rem] text-ink-3 underline underline-offset-4 transition-colors hover:text-ink"
          >
            Back to all work
          </button>
        </div>
      </article>
    </div>
  );
}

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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const project = slug ? getProject(slug) : undefined;
  const open = Boolean(project);

  useEffect(() => setMounted(true), []);

  /* Escape closes. Tab stays inside. The page behind does not scroll. */
  const onKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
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
    [open, onClose]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", onKeyDown);
    document.body.dataset.scrollLocked = "true";
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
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
        <motion.div
          className="fixed inset-0 z-[150]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/45 backdrop-blur-[3px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="absolute inset-x-0 bottom-0 top-3 overflow-hidden rounded-t-[1.5rem] bg-paper shadow-[0_-20px_60px_-30px_rgba(0,0,0,0.6)] md:inset-x-3 md:top-4 md:rounded-t-[2rem]"
            initial={{ y: reduced ? 0 : "3%", opacity: reduced ? 0 : 1 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reduced ? 0 : "3%", opacity: 0 }}
            transition={{ duration: 0.45, ease: easeOutExpo }}
          >
            {/* Always reachable, always in the same place. */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-end p-3 md:p-4">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                data-cursor-target="close"
                className="pointer-events-auto flex items-center gap-2 rounded-full border border-line bg-paper/85 px-4 py-2.5 text-[0.875rem] backdrop-blur-md transition-colors hover:bg-ink hover:text-paper"
              >
                Close
                <Close className="size-3.5" />
                <kbd className="label-mono hidden rounded border border-line px-1.5 py-0.5 sm:inline">
                  Esc
                </kbd>
              </button>
            </div>

            <CaseStudy
              project={project}
              onClose={onClose}
              onNext={onNavigate}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
