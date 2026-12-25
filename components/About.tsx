"use client";

import { filmSrc, stills } from "@/lib/media";
import { asset, stats } from "@/lib/site";
import { VideoStill } from "./ui/Media";
import { Reveal } from "./ui/Reveal";
import { Dot } from "./ui/SectionHeader";
import { SectionLabel } from "./ui/SectionLabel";

/* Only real numbers go on the page — fill `stats` in lib/site.ts to show them. */
const realStats = stats.filter((s) => s.value !== null);

const principles = [
  { title: "We ask before we draw", body: "Your business and users come first." },
  { title: "We untangle the messy stuff", body: "Confusing journeys become clear flows." },
  { title: "Then we make it look good", body: "Tailored to you. Never a template." },
];

/** A photo set into the headline like a word — the page's signature move. */
function Pill({ still, className = "" }: { still: keyof typeof stills; className?: string }) {
  return (
    <span
      className={`relative mx-[0.1em] h-[0.72em] w-[1.5em] overflow-hidden rounded-[0.08em] bg-paper-2 align-baseline ${className}`}
    >
      <VideoStill src={asset(filmSrc)} {...stills[still]} className="absolute inset-0" />
    </span>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-24 md:py-32"
      aria-labelledby="about-title"
    >
      <div className="container-mark">
        <SectionLabel>About</SectionLabel>

        <Reveal>
        <h2
          id="about-title"
          className="display-condensed mt-8 text-[clamp(2.75rem,8.4vw,8.25rem)] md:mt-12"
        >
          We design<span className="md:hidden">.</span>{" "}
          <Pill still="atWork" className="hidden md:inline-block" />
          We solve.
          <br className="hidden md:block" /> We leave
          <Pill still="coffee" className="hidden md:inline-block" /> a mark
          <Dot />
        </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-12">
          <figure className="aspect-[4/3] overflow-hidden rounded-mark-lg bg-paper-2 lg:col-span-8 lg:aspect-[16/10]">
            <VideoStill src={asset(filmSrc)} {...stills.atWork} />
          </figure>

          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
            <p className="text-xl leading-[1.45] text-ink-2 md:text-2xl">
              A small product design studio turning ideas into websites and apps
              people enjoy using.
            </p>
            <figure className="aspect-[4/3] overflow-hidden rounded-mark-lg bg-paper-2">
              <VideoStill src={asset(filmSrc)} {...stills.coffee} />
            </figure>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-x-8 md:mt-16 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 0.1}
              className="flex gap-4 border-t border-line-strong py-6"
            >
              <span
                aria-hidden="true"
                className="mt-[0.55rem] size-2.5 shrink-0 rounded-full bg-mark"
              />
              <div>
                <h3 className="font-display text-[1.375rem] font-semibold leading-[1.15] tracking-[-0.02em]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-[1.5] text-ink-2">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        {realStats.length > 0 && (
          <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-line pt-10 lg:grid-cols-4">
            {realStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06} className="flex flex-col gap-2">
                <dt className="order-2 text-[0.9375rem] text-ink-3">{s.label}</dt>
                <dd className="display-condensed order-1 text-[clamp(2.75rem,5vw,4.5rem)] text-mark">
                  {s.value}
                  {s.suffix}
                </dd>
              </Reveal>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
