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
      className={`relative mx-[0.12em] h-[0.78em] w-[1.75em] translate-y-[0.08em] overflow-hidden rounded-full bg-paper-2 align-baseline ${className}`}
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
        <SectionLabel index="01">About</SectionLabel>

        <h2
          id="about-title"
          className="mt-10 font-display text-[clamp(2.75rem,7.6vw,7.75rem)] font-bold leading-[0.95] tracking-[-0.045em] md:mt-14"
        >
          We design<span className="md:hidden">.</span>{" "}
          <Pill still="atWork" className="hidden md:inline-block" />
          We solve.
          <br className="hidden md:block" /> We leave
          <Pill still="coffee" className="hidden md:inline-block" /> a mark
          <Dot />
        </h2>

        <div className="mt-16 grid gap-5 md:mt-20 lg:grid-cols-12">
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
        </div>

        <ol className="mt-5 grid gap-5 md:grid-cols-3">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="dot-row flex flex-col justify-between gap-10 rounded-mark-lg bg-paper-2 p-6 md:min-h-[13rem] md:p-7"
            >
              <span className="flex items-center gap-2.5 font-mono text-[0.8125rem] text-mark">
                <span data-dot-stop="" aria-hidden="true" className="size-2 rounded-full bg-mark" />
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="dot-title font-display text-[1.5rem] font-bold leading-[1.1] tracking-[-0.025em]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] text-ink-3">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>

        {realStats.length > 0 && (
          <dl className="mt-16 grid grid-cols-2 gap-y-10 border-t border-line pt-10 lg:grid-cols-4">
            {realStats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06} className="flex flex-col gap-2">
                <dt className="order-2 text-[0.9375rem] text-ink-3">{s.label}</dt>
                <dd className="order-1 font-display text-[clamp(2.5rem,4.5vw,4rem)] font-bold leading-none tracking-[-0.04em] text-mark">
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
