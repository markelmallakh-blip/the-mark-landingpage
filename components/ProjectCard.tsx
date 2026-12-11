"use client";

import type { Project } from "@/lib/projects";
import { ArrowUpRight } from "./ui/Marks";
import { BrowserFrame, PhoneFrame } from "./ui/Mockups";

/**
 * A project tile: the client's own brand colour as the stage, the homepage in
 * a browser rising out of it, and a phone alongside when there's a mobile design.
 */
export function ProjectCard({
  project,
  onOpen,
  wide = false,
}: {
  project: Project;
  onOpen: (slug: string, el: HTMLElement) => void;
  /** Full-width tile: more stage, the phone gets room. */
  wide?: boolean;
}) {
  const phone = project.mobile[0];
  return (
    <button
      type="button"
      onClick={(e) => onOpen(project.slug, e.currentTarget)}
      data-cursor-target="view"
      aria-label={`Open case study: ${project.name}`}
      className="group block w-full text-left"
    >
      <div
        className={`relative isolate overflow-hidden rounded-mark-lg ${
          wide ? "aspect-[4/3] md:aspect-[21/10]" : "aspect-[4/3]"
        }`}
        style={{ backgroundColor: project.brand.primary }}
      >
        {/* soft light so flat brand colours don't look like a swatch */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,255,255,0.22),transparent_60%)]"
        />
        <div
          className={`absolute inset-x-[8%] top-[10%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 ${
            wide ? "md:inset-x-[14%]" : ""
          }`}
        >
          <BrowserFrame src={project.cover.src} alt={project.cover.alt} priority={wide} />
        </div>
        {phone && (
          <div
            className={`absolute bottom-[-6%] right-[5%] w-[22%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3 ${
              wide ? "md:right-[9%] md:w-[15%]" : ""
            }`}
          >
            <PhoneFrame src={phone.src} alt={phone.alt} />
          </div>
        )}
        <span
          aria-hidden="true"
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-paper text-ink transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:right-5 md:top-5 md:scale-75 md:opacity-0 md:group-hover:scale-100 md:group-hover:opacity-100"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display text-[clamp(1.5rem,2.2vw,2rem)] font-bold leading-none tracking-[-0.025em]">
            {project.name}
          </h3>
          <p className="mt-2 text-[0.9375rem] text-ink-3">{project.tagline}</p>
        </div>
        <p className="shrink-0 pt-1 text-right text-[0.8125rem] text-ink-3">
          {project.platform}
          {project.location && (
            <>
              <br />
              {project.location.replace(/\s*\(.*\)$/, "")}
            </>
          )}
        </p>
      </div>
    </button>
  );
}
