"use client";

import type { Project } from "@/lib/projects";
import { BrowserFrame, PhoneFrame } from "./ui/Mockups";

/**
 * A project slide: a white card holding the client's own brand colour as a
 * stage, with the homepage in a browser (and a phone when there's a mobile
 * design). Underneath, just the name and what kind of site it is.
 */
export function ProjectCard({
  project,
  onOpen,
  priority = false,
}: {
  project: Project;
  onOpen: (slug: string, el: HTMLElement) => void;
  /** Load the screenshot straight away (the first slides). */
  priority?: boolean;
}) {
  const phone = project.mobile[0];
  const kind = project.platform.replace(/\s+website$/i, "");
  const place = project.location.replace(/\s*\(.*\)$/, "");

  return (
    <button
      type="button"
      onClick={(e) => onOpen(project.slug, e.currentTarget)}
      data-cursor-target="view"
      aria-label={`Open case study: ${project.name}, ${project.tagline}`}
      className="group block w-full rounded-mark-lg bg-paper p-1.5 text-left text-ink shadow-[0_0_0_1px_rgba(11,13,31,0.1),0_14px_28px_-12px_rgba(11,13,31,0.18),0_40px_60px_-30px_rgba(11,13,31,0.25)] md:p-2"
    >
      <div
        className="relative isolate aspect-[3/2] overflow-hidden rounded-mark"
        style={{ backgroundColor: project.brand.primary }}
      >
        {/* soft light so flat brand colours don't look like a swatch */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_0%,rgba(255,255,255,0.22),transparent_60%)]"
        />
        <div className="absolute inset-x-[9%] top-[12%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2">
          <BrowserFrame shot={project.cover} priority={priority} />
        </div>
        {phone && (
          <div className="absolute bottom-[-8%] right-[5%] w-[20%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-3">
            <PhoneFrame shot={phone} />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-3.5 md:px-4 md:pb-2.5 md:pt-4">
        <h3 className="truncate font-sans text-[1rem] font-medium leading-tight tracking-[-0.01em] md:text-[1.0625rem]">
          {project.name}
        </h3>
        <span className="flex shrink-0 gap-1.5">
          <Tag>{kind}</Tag>
          {place && <Tag className="hidden xl:inline-block">{place}</Tag>}
        </span>
      </div>
    </button>
  );
}

function Tag({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span
      className={`rounded-[0.375rem] border border-ink/25 px-2.5 py-1.5 text-[0.8125rem] leading-none text-ink ${className}`}
    >
      {children}
    </span>
  );
}
