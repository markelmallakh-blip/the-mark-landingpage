"use client";

import type { ReactNode } from "react";
import { DeviceStackVisual, FlowResolveVisual } from "./ServiceVisuals";
import { MaskText, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

/* On the blue field the mark-blue hover state would be invisible, so the
   accent inverts to paper instead. */
function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="label-mono rounded-full border border-paper/35 px-3 py-1.5 text-paper/85 transition-colors duration-300 hover:border-paper hover:text-paper">
      {children}
    </li>
  );
}

function Service({
  number,
  kicker,
  title,
  body,
  tags,
  visual,
  flip = false,
}: {
  number: string;
  kicker: string;
  title: ReactNode;
  body: ReactNode;
  tags: string[];
  visual: ReactNode;
  flip?: boolean;
}) {
  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-10">
      <div
        className={`lg:col-span-5 ${flip ? "lg:col-start-8 lg:row-start-1" : ""}`}
      >
        <Reveal>
          <p className="label-mono mb-5 flex items-center gap-2.5 text-paper/85">
            <span className="grid size-6 place-items-center rounded-full bg-paper text-[0.625rem] font-medium text-mark">
              {number}
            </span>
            {kicker}
          </p>
        </Reveal>

        <MaskText
          as="h3"
          lines={[title]}
          className="display-md font-display max-w-[14ch]"
        />

        <Reveal delay={0.06}>
          <div className="mt-5 space-y-4 text-base leading-[1.6] text-paper md:text-lg">
            {body}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <ul className="mt-7 flex flex-wrap gap-2">
            {tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal
        delay={0.08}
        className={`lg:col-span-6 ${flip ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7"}`}
      >
        {visual}
      </Reveal>
    </article>
  );
}

export function Services() {
  return (
    /* Full-bleed: the colour lives on the section, the container sits inside,
       so the band runs edge to edge and splits the page in two. */
    <section
      id="services"
      className="grain relative isolate scroll-mt-24 bg-mark py-24 text-paper md:py-32 lg:py-40"
      aria-labelledby="services-title"
    >
      <div className="container-mark">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-3">
            <SectionLabel index="02" tone="paper">Services</SectionLabel>
          </Reveal>

          <div className="lg:col-span-9">
            <MaskText
              as="h2"
              id="services-title"
              lines={[
                <>
                  From &ldquo;we have an idea&rdquo;
                </>,
                <>
                  to &ldquo;damn, this works<span className="text-pink">.</span>&rdquo;
                </>,
              ]}
              className="display-lg font-display max-w-[18ch]"
            />
            <Reveal delay={0.08}>
              <p className="mt-8 max-w-[58ch] text-lg leading-[1.5] text-paper/85 md:text-xl">
                Whether you&rsquo;re starting from a sketch, an existing product
                that needs fixing, or a business still doing things the
                old-fashioned way — we help turn it into a simple digital
                experience.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 space-y-24 md:mt-28 md:space-y-32 lg:space-y-40">
          <Service
            number="01"
            kicker="UX & Product Design"
            title={
              <>
                We solve the messy stuff<span className="text-pink">.</span>
              </>
            }
            body={
              <>
                <p>
                  Complex processes, confusing journeys, scattered requirements —
                  we turn them into clear, intuitive digital experiences.
                </p>
                <p className="text-paper/85">
                  We understand the business, plan the experience, map user
                  journeys, build flows and wireframes, and make sure everything
                  makes sense before worrying about how pretty it looks.
                </p>
              </>
            }
            tags={[
              "Product Strategy",
              "UX Research",
              "User Flows",
              "Information Architecture",
              "Wireframes",
              "Prototypes",
            ]}
            visual={<FlowResolveVisual />}
          />

          <Service
            number="02"
            kicker="UI & Visual Design"
            title={
              <>
                Then we make it look damn good
                <span className="text-pink">.</span>
              </>
            }
            flip
            body={
              <>
                <p>No recycled templates.</p>
                <p className="text-paper/85">
                  Every interface is tailored around the product, audience, and
                  personality — creating a distinctive experience that still
                  feels effortless to use.
                </p>
              </>
            }
            tags={[
              "Responsive Websites",
              "Web Applications",
              "Mobile Applications",
              "Dashboards",
              "Design Systems",
              "Interactive Prototypes",
            ]}
            visual={<DeviceStackVisual />}
          />
        </div>
      </div>
    </section>
  );
}
