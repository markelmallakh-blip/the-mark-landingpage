"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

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
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-3">
            <SectionLabel index="04">Selected work</SectionLabel>
          </Reveal>

          <div className="flex flex-col gap-8 lg:col-span-9 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="work-title"
              className="font-display text-[clamp(2.75rem,6.4vw,6.5rem)] font-extrabold leading-[0.78] tracking-[-0.05em]"
            >
              <Reveal as="span" className="relative block">
                Some marks
              </Reveal>
              <Reveal
                as="span"
                delay={0.08}
                className="stack-cut relative z-10 block text-mark"
              >
                we&rsquo;ve left.
              </Reveal>
            </h2>
            <Reveal delay={0.12}>
              <p className="max-w-[34ch] text-lg leading-[1.5] text-ink-3">
                A selection of products, platforms, apps, and websites
                we&rsquo;ve helped bring to life.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-x-5 gap-y-14 md:grid-cols-2 lg:mt-24 lg:gap-y-20">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              onOpen={open}
            />
          ))}
        </div>
      </div>

      <ProjectModal slug={active} onClose={close} onNavigate={navigate} />
    </section>
  );
}
