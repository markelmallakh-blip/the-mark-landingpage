"use client";

import { MaskText, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";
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
          <Reveal className="lg:col-span-3">
            <SectionLabel index="01">About</SectionLabel>
          </Reveal>

          <div className="lg:col-span-9">
            <MaskText
              as="h2"
              id="about-title"
              lines={[
                "We design. We solve.",
                <>
                  We leave a mark<span className="text-mark">.</span>
                </>,
              ]}
              className="display-lg font-display max-w-[16ch]"
            />

            <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 md:gap-10 lg:mt-16">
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
