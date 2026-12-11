"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Dot, SectionHeader } from "./ui/SectionHeader";

const HASH = "#work/";
/** One wide tile + three rows of two before "see all". */
const FIRST = 7;

export function Projects() {
  const [active, setActive] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const shown = all ? projects : projects.slice(0, FIRST);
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

  return (
    <section
      id="work"
      className="scroll-mt-24 py-24 md:py-32"
      aria-labelledby="work-title"
    >
      <div className="container-mark">
        <SectionHeader
          index="04"
          label="Selected work"
          id="work-title"
          title={
            <>
              Some marks we&rsquo;ve already left
              <Dot />
            </>
          }
          intro="Websites, shops and booking platforms we’ve designed for clients in Egypt, Saudi Arabia and the UAE."
        />

        <div className="mt-16 grid grid-cols-1 gap-x-5 gap-y-14 md:mt-20 md:grid-cols-2 lg:gap-y-16">
          {shown.map((project, i) => (
            <div key={project.slug} className={i === 0 ? "md:col-span-2" : ""}>
              <ProjectCard project={project} onOpen={open} wide={i === 0} />
            </div>
          ))}
        </div>

        {!all && projects.length > FIRST && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => setAll(true)}
              className="rounded-full border border-line-strong px-6 py-3.5 text-[0.9375rem] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              See all {projects.length} projects
            </button>
          </div>
        )}
      </div>

      <ProjectModal slug={active} onClose={close} onNavigate={navigate} />
    </section>
  );
}
