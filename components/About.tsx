"use client";

import { motion, useReducedMotion } from "framer-motion";
import { stats } from "@/lib/site";
import { easeOutExpo, viewportSoft } from "@/lib/motion";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

const statement = [
  { text: "We design.", tone: "text-ink" },
  { text: "We solve.", tone: "text-ink" },
  { text: "We leave a mark.", tone: "text-mark" },
];

export function About() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-24 py-24 md:py-36 lg:py-44"
      aria-labelledby="about-title"
    >
      <div className="container-mark">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-6">
          <Reveal className="lg:col-span-3">
            <SectionLabel index="01">About</SectionLabel>
          </Reveal>

          <div className="lg:col-span-9">
            <h2
              id="about-title"
              className="font-display text-[clamp(2.75rem,7.2vw,7.5rem)] font-extrabold leading-[0.78] tracking-[-0.05em]"
            >
              {statement.map((line, i) => (
                <motion.span
                  key={line.text}
                  className={`relative block ${line.tone} ${i > 0 ? "stack-cut" : ""}`}
                  style={{ zIndex: i }}
                  initial={{ opacity: 0, y: reduced ? 0 : 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportSoft}
                  transition={{
                    duration: reduced ? 0.2 : 0.9,
                    ease: easeOutExpo,
                    delay: reduced ? 0 : i * 0.08,
                  }}
                >
                  {line.text}
                </motion.span>
              ))}
            </h2>

            <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-10">
              <Reveal delay={0.05}>
                <p className="text-xl leading-[1.45] text-ink md:text-2xl">
                  The Mark is a digital product design studio helping startups
                  and businesses turn ideas into experiences that make sense,
                  look great, and feel effortless.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-base leading-[1.65] text-ink-3 md:text-lg">
                  We don&rsquo;t jump straight into pretty screens. We ask
                  questions, understand your business, untangle the complicated
                  stuff, and then design the right experience around it.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 border-t border-line md:mt-28 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.06}
              className={`flex flex-col gap-3 border-line py-8 md:py-10 ${
                i % 2 === 1 ? "border-l pl-5 md:pl-8" : "lg:pl-0"
              } ${i >= 2 ? "border-t lg:border-t-0" : ""} ${
                i === 2 ? "lg:border-l lg:pl-8" : ""
              }`}
            >
              <dt className="order-2 text-[0.9375rem] text-ink-3">{s.label}</dt>
              <dd className="order-1 font-display text-[clamp(3rem,5.5vw,5rem)] font-extrabold leading-none tracking-[-0.04em] text-mark">
                {s.value ?? "XX"}
                <span className="text-ink">{s.suffix}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
