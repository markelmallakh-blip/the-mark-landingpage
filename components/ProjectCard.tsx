"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, type MouseEvent } from "react";
import { accentVar, type Project } from "@/lib/projects";
import { AssetView } from "./ui/AssetView";
import { ArrowUpRight } from "./ui/Marks";
import { easeOutExpo } from "@/lib/motion";

const aspect: Record<Project["size"], string> = {
  hero: "aspect-[4/3] sm:aspect-[16/10] lg:aspect-[21/9]",
  wide: "aspect-[4/3] lg:aspect-[16/9]",
  standard: "aspect-[4/3]",
  tall: "aspect-[4/3] sm:aspect-[3/4]",
};

const sizesAttr: Record<Project["size"], string> = {
  hero: "(max-width: 1024px) 100vw, 92vw",
  wide: "(max-width: 1024px) 100vw, 70vw",
  standard: "(max-width: 1024px) 100vw, 55vw",
  tall: "(max-width: 1024px) 100vw, 32vw",
};

export function ProjectCard({
  project,
  index,
  onOpen,
  className = "",
}: {
  project: Project;
  index: number;
  onOpen: (slug: string, el: HTMLElement) => void;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  /* A tilt small enough that you feel it more than you see it. */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [3, -3]), {
    stiffness: 200,
    damping: 24,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-3.5, 3.5]), {
    stiffness: 200,
    damping: 24,
  });

  const onMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={() => ref.current && onOpen(project.slug, ref.current)}
      onMouseMove={onMove}
      onMouseLeave={reset}
      data-cursor-target="view"
      aria-label={`Open case study: ${project.name}`}
      className={`group relative block w-full text-left ${className}`}
      initial={{ opacity: 0, y: reduced ? 0 : 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: easeOutExpo, delay: (index % 2) * 0.08 }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        className={`relative overflow-hidden rounded-mark bg-paper-2 md:rounded-mark-lg ${aspect[project.size]}`}
        style={reduced ? undefined : { rotateX: rx, rotateY: ry }}
      >
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]">
          <AssetView
            asset={project.thumb}
            accent={accentVar[project.accent]}
            seed={index}
            sizes={sizesAttr[project.size]}
            fill
            showLabel={false}
          />
        </div>

        {/* Hover arrow — lives in the corner, leans out on hover */}
        <span
          /* Always visible on touch, where there is no hover to reveal it. */
          className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-ink text-paper transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-focus-visible:opacity-100 md:right-5 md:top-5 md:opacity-0 md:group-hover:opacity-100"
          aria-hidden="true"
        >
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </motion.div>

      {/* Metadata — the line under the image does the work, not a card chrome */}
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 md:mt-5">
        <h3 className="display-md font-display text-[clamp(1.375rem,2.4vw,2rem)] leading-none">
          {project.name}
          {project.isPlaceholder && (
            <span className="label-mono ml-3 align-middle rounded-full border border-line-strong px-2 py-1 text-ink-3">
              Placeholder
            </span>
          )}
        </h3>
        <p className="label-mono text-ink-3">
          {project.industry} · {project.platform}
        </p>
      </div>

      <div className="mt-2 flex items-center justify-between gap-4">
        <p className="text-[0.9375rem] text-ink-2">
          {project.services.join(" · ")}
        </p>
        <span className="hidden items-center gap-1.5 text-[0.9375rem] text-ink-3 transition-colors group-hover:text-mark sm:flex">
          View project
          <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* underline that draws in on hover */}
      <span
        aria-hidden="true"
        className="mt-4 block h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
      />
    </motion.button>
  );
}
