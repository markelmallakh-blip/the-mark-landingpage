"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { easeOutExpo } from "@/lib/motion";
import { HeroCanvas } from "./HeroCanvas";
import { MarkButton } from "./ui/Button";
import { ArrowDown, ArrowUpRight } from "./ui/Marks";

const headline = ["Good ideas deserve", "a great digital", "experience."];

const services = [
  "UX Strategy",
  "Product Design",
  "UI Design",
  "Websites",
  "Mobile Apps",
];

export function Hero() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative overflow-x-clip pb-10 pt-[calc(var(--nav-h)+1.5rem)] md:pb-14 md:pt-[calc(var(--nav-h)+3rem)]"
      aria-labelledby="hero-title"
    >
      <div className="container-mark">
        <div className="grid items-center gap-y-8 lg:grid-cols-12 lg:gap-x-6">
          {/* ---------- editorial column ---------- */}
          <div className="lg:col-span-7">
            <motion.p
              className="label-mono mb-6 flex items-center gap-2 text-ink-3 md:mb-9"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <span className="inline-block size-1.5 rounded-full bg-mark" />
              Digital product design studio
            </motion.p>

            <h1 id="hero-title" className="display-hero font-display">
              {headline.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.05em]">
                  <motion.span
                    className="block"
                    initial={{ y: reduced ? 0 : "108%", opacity: reduced ? 0 : 1 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: reduced ? 0.3 : 1,
                      ease: easeOutExpo,
                      delay: reduced ? 0 : 0.12 + i * 0.09,
                    }}
                  >
                    {i === 2 ? (
                      <>
                        experience
                        <span className="text-mark">.</span>
                      </>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="mt-8 max-w-[44ch] text-lg leading-[1.45] text-ink-2 md:mt-10 md:text-xl"
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.5 }}
            >
              We turn ideas, messy flows, and ambitious plans into digital
              products people actually enjoy using.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3 md:mt-10"
              initial={{ opacity: 0, y: reduced ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.6 }}
            >
              <MarkButton
                href="#lets-talk"
                size="lg"
                magnetic={10}
                className="w-full sm:w-auto"
              >
                Start a project
                <ArrowUpRight className="size-4" />
              </MarkButton>
              <MarkButton
                href="#work"
                variant="outline"
                size="lg"
                magnetic={6}
                className="w-full sm:w-auto"
              >
                See our work
                <ArrowDown className="size-4" />
              </MarkButton>
            </motion.div>
          </div>

          {/* ---------- the chaos → clarity canvas ---------- */}
          <motion.div
            className="relative lg:col-span-5 lg:-mr-[3vw] xl:-mr-[5vw]"
            initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.25 }}
          >
            <HeroCanvas scrollTarget={sectionRef} />
            <p className="sr-only">
              An animated illustration: scattered sticky notes, flows and
              wireframes gradually arrange themselves into a finished interface.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ---------- services rail ---------- */}
      <motion.div
        className="container-mark mt-12 md:mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.8 }}
      >
        <ul className="hairline flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 md:gap-x-8">
          {services.map((s) => (
            <li key={s} className="label-mono text-ink-3">
              {s}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
