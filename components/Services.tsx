"use client";

import type { ReactNode } from "react";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

function ServiceCard({
  number,
  kicker,
  title,
  lead,
  body,
  tags,
  delay = 0,
}: {
  number: string;
  kicker: string;
  title: ReactNode;
  lead: string;
  body: string;
  tags: string[];
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className="flex flex-col rounded-[1.75rem] bg-paper p-7 text-ink md:rounded-[2.25rem] md:p-10 lg:p-12"
    >
      <div className="flex items-center justify-between">
        <span className="text-[0.9375rem] font-medium text-ink-3">{kicker}</span>
        <span className="font-display text-[2.5rem] font-extrabold leading-none tracking-[-0.04em] text-mark/15">
          {number}
        </span>
      </div>

      <h3 className="mt-10 max-w-[12ch] font-display text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold leading-[0.9] tracking-[-0.04em] md:mt-16">
        {title}
      </h3>

      <p className="mt-6 text-lg font-medium leading-[1.45] md:text-xl">{lead}</p>
      <p className="mt-3 text-base leading-[1.65] text-ink-3 md:text-[1.0625rem]">
        {body}
      </p>

      <div className="flex-1" />
      <ul className="mt-10 grid grid-cols-1 border-t border-line sm:grid-cols-2">
        {tags.map((t) => (
          <li
            key={t}
            className="flex items-center gap-3 border-b border-line py-3.5 text-[0.9375rem] sm:odd:pr-4 sm:even:pl-4"
          >
            <span className="size-2 shrink-0 rounded-[2px] bg-mark" />
            {t}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

const process = [
  {
    step: "Listen",
    body: "Your idea, requirements, users and business — before anything else.",
  },
  {
    step: "Map",
    body: "Journeys, flows, architecture and wireframes that make sense first.",
  },
  {
    step: "Design",
    body: "Tailored interfaces, systems and prototypes. No recycled templates.",
  },
  {
    step: "Iterate",
    body: "Edits and refinement until it’s something you’re happy to launch.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="relative isolate scroll-mt-24 bg-mark py-24 text-paper md:py-36 lg:py-44"
      aria-labelledby="services-title"
    >
      <div className="container-mark">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-3">
            <SectionLabel index="02" tone="paper">
              Services
            </SectionLabel>
          </Reveal>

          <div className="lg:col-span-9">
            <Reveal>
              <h2
                id="services-title"
                className="font-display text-[clamp(2.5rem,6.2vw,6.25rem)] font-extrabold leading-[0.88] tracking-[-0.045em]"
              >
                <span className="block">From &ldquo;we have an idea&rdquo;</span>
                <span className="block">
                  to &ldquo;damn, this works.&rdquo;
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-10 max-w-[56ch] text-lg leading-[1.5] text-paper/80 md:text-xl">
                Whether you&rsquo;re starting from a sketch, an existing product
                that needs fixing, or a business still doing things the
                old-fashioned way — we help turn it into a simple digital
                experience.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid gap-4 md:mt-24 lg:grid-cols-2 lg:gap-5">
          <ServiceCard
            number="01"
            kicker="UX & Product Design"
            title="We solve the messy stuff."
            lead="Complex processes, confusing journeys, scattered requirements — turned into clear, intuitive experiences."
            body="We understand the business, plan the experience, map user journeys, build flows and wireframes, and make sure everything makes sense before worrying about how pretty it looks."
            tags={[
              "Product Strategy",
              "UX Research",
              "User Flows",
              "Information Architecture",
              "Wireframes",
              "Prototypes",
            ]}
          />
          <ServiceCard
            number="02"
            kicker="UI & Visual Design"
            title="Then we make it look damn good."
            lead="No recycled templates."
            body="Every interface is tailored around the product, audience, and personality — creating a distinctive experience that still feels effortless to use."
            tags={[
              "Responsive Websites",
              "Web Applications",
              "Mobile Applications",
              "Dashboards",
              "Design Systems",
              "Interactive Prototypes",
            ]}
            delay={0.08}
          />
        </div>

        <ol className="mt-16 grid grid-cols-1 border-t border-paper/25 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal
              as="li"
              key={p.step}
              delay={i * 0.06}
              className="border-b border-paper/25 py-8 sm:pr-8 lg:border-b-0 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:pl-8"
            >
              <span className="font-mono text-[0.75rem] text-paper/60">
                Step {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-[2rem] font-extrabold leading-none tracking-[-0.035em]">
                {p.step}
              </h3>
              <p className="mt-3 max-w-[30ch] text-[0.9375rem] leading-[1.55] text-paper/80">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
