"use client";

import { Reveal } from "./ui/Reveal";
import { ArrowUpRight } from "./ui/Marks";
import { SectionHeader } from "./ui/SectionHeader";

const services = [
  { name: "UX & product design", tags: ["Research", "User journeys", "Flows", "Wireframes"] },
  { name: "UI & visual design", tags: ["Websites", "Web apps", "Mobile apps", "Dashboards"] },
  { name: "Design systems", tags: ["Components", "Tokens", "Guidelines"] },
  { name: "Prototyping", tags: ["Clickable prototypes", "Usability tests", "Dev handoff"] },
];

const process = [
  { step: "Listen", body: "Your idea, users and business." },
  { step: "Map", body: "Flows that make sense first." },
  { step: "Design", body: "Screens made for you." },
  { step: "Iterate", body: "Tweaks until you’re happy." },
];

export function Services() {
  return (
    <section
      data-nav="blue"
      id="services"
      data-dot-stop="fill"
      className="relative isolate scroll-mt-24 bg-mark py-24 text-paper md:py-32"
      aria-labelledby="services-title"
    >
      <div className="container-mark">
        <SectionHeader
          index="02"
          label="Services"
          id="services-title"
          tone="paper"
          title={<>From &ldquo;we have an idea&rdquo; to &ldquo;damn, this works.&rdquo;</>}
        />

        <ul className="mt-16 border-t border-paper/25 md:mt-20">
          {services.map((sv, i) => (
            <li
              key={sv.name}
              className="group relative grid grid-cols-[2.5rem_1fr] items-center gap-x-4 gap-y-3 border-b border-paper/25 py-7 transition-colors duration-500 md:grid-cols-[4rem_1fr_auto_3.5rem] md:py-9"
            >
              <span className="font-mono text-[0.8125rem] text-paper/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-[clamp(2rem,5vw,4.5rem)] font-bold leading-none tracking-[-0.04em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:translate-x-3">
                {sv.name}
              </h3>
              <ul className="col-start-2 flex flex-wrap gap-2 md:col-start-3 md:justify-end">
                {sv.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-paper/30 px-3 py-1 text-[0.8125rem] text-paper/85 transition-colors duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-mark"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <span
                aria-hidden="true"
                className="hidden size-12 place-items-center justify-self-end rounded-full border border-paper/30 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:border-paper group-hover:bg-paper group-hover:text-mark md:grid"
              >
                <ArrowUpRight className="size-4" />
              </span>
            </li>
          ))}
        </ul>

        <ol className="mt-16 grid grid-cols-1 border-t border-paper/20 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal
              as="li"
              key={p.step}
              delay={i * 0.06}
              className="border-b border-paper/20 py-8 sm:pr-8 lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-8"
            >
              <span className="font-mono text-[0.8125rem] text-paper/60">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-[1.5rem] font-bold leading-none tracking-[-0.02em]">
                {p.step}
              </h3>
              <p className="mt-3 max-w-[30ch] text-[0.9375rem] leading-[1.55] text-paper/70">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
