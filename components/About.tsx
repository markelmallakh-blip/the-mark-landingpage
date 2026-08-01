"use client";

import { Reveal, WaveText } from "./ui/Reveal";
import { Stats } from "./Stats";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 py-24 md:py-32 lg:py-40"
      aria-labelledby="about-title"
    >
      <div className="container-mark">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-12">
            <WaveText
              as="h2"
              id="about-title"
              accentFinal
              lines={["We design. We solve.", "We leave a mark."]}
              className="display-lg font-display mx-auto max-w-[18ch] text-center"
            />

            <div className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-10 lg:mt-20">
              <Reveal delay={0.05}>
                <p className="text-lg leading-[1.5] text-ink-2 md:text-xl">
                  The Mark is a digital product design studio helping startups
                  and businesses turn ideas into experiences that make sense,
                  look great, and feel effortless.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-base leading-[1.6] text-ink-3 md:text-lg">
                  We don&rsquo;t jump straight into pretty screens. We ask
                  questions, understand your business, untangle the complicated
                  stuff, and then design the right experience around it.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        <div className="mt-20 md:mt-28 lg:mt-32">
          <Stats />
        </div>
      </div>
    </section>
  );
}
