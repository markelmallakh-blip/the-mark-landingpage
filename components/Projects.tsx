"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { MaskText, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

/**
 * Editorial placement. Sizes alternate and columns deliberately don't line
 * up — the grid is 12 columns, the layout just refuses to fill all of them.
 */
const placement = [
  "lg:col-span-12",
  "lg:col-span-4",
  "lg:col-span-7 lg:col-start-6 lg:mt-20",
  "lg:col-span-9",
  "lg:col-span-5 lg:col-start-2",
  "lg:col-span-4 lg:col-start-8 lg:mt-16",
];

const HASH = "#work/";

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

  return (
    <section
      id="work"
      className="scroll-mt-24 py-24 md:py-32 lg:py-40"
      aria-labelledby="work-title"
    >
      <div className="container-mark">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-3">
            <SectionLabel index="04">Selected work</SectionLabel>
          </Reveal>

          <div className="lg:col-span-9">
            <MaskText
              as="h2"
              id="work-title"
              lines={[
                "Some marks",
                <>
                  we&rsquo;ve already left<span className="text-mark">.</span>
                </>,
              ]}
              className="display-lg font-display max-w-[14ch]"
            />
            <Reveal delay={0.08}>
              <p className="mt-8 max-w-[52ch] text-lg leading-[1.5] text-ink-2 md:text-xl">
                A selection of products, platforms, apps, and websites
                we&rsquo;ve helped bring to life.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 sm:gap-y-20 lg:mt-24 lg:grid-cols-12 lg:gap-y-24">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              onOpen={open}
              className={`${i === 0 ? "sm:col-span-2" : ""} ${
                placement[i] ?? "lg:col-span-6"
              }`}
            />
          ))}
        </div>
      </div>

      <ProjectModal slug={active} onClose={close} onNavigate={navigate} />
    </section>
  );
}
