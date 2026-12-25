"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset, site } from "@/lib/site";
import { MarkButton } from "./ui/Button";
import { ArrowUpRight } from "./ui/Marks";
import { Reveal } from "./ui/Reveal";
import { SectionHeader } from "./ui/SectionHeader";

function Skeleton() {
  return (
    <div className="flex h-[26rem] w-full flex-col gap-4 rounded-mark border border-line p-6">
      <span className="text-[0.875rem] text-ink-3">Loading calendar…</span>
      <div className="h-8 w-2/5 animate-pulse rounded-full bg-[rgba(11,13,31,0.06)]" />
      <div className="grid flex-1 grid-cols-7 gap-2">
        {Array.from({ length: 28 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-md bg-[rgba(11,13,31,0.05)]"
            style={{ animationDelay: `${i * 20}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

const CalInline = dynamic(() => import("./CalInline"), {
  ssr: false,
  loading: () => <Skeleton />,
});

const notes = [
  "No giant briefing document needed.",
  "No sales presentation.",
  "Just a conversation.",
];

export function Booking() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="lets-talk"
      className="scroll-mt-24 py-24 md:py-32"
      aria-labelledby="booking-title"
    >
      <div className="container-mark">
        <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div className="min-w-0 flex-1">
            <SectionHeader label="Let’s talk" id="booking-title" title="Let’s hear your idea" />
          </div>
          {/* The button sits on the right, level with the headline. */}
          <Reveal delay={0.2} className="hidden shrink-0 lg:block">
            <MarkButton href={site.calFallbackUrl} size="lg" external>
              Schedule a call
              <ArrowUpRight className="size-4" />
            </MarkButton>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-y-10 md:mt-16 lg:grid-cols-12 lg:items-start lg:gap-x-10">
          {/* ---------- invitation ---------- */}
          <div className="lg:col-span-4">
            <Reveal delay={0.08}>
              <p className="max-w-[30ch] text-xl leading-[1.45] text-ink-2 md:text-[1.375rem]">
                Tell us about your idea. Pick a time that works for you.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-8 space-y-1.5">
                {notes.map((n) => (
                  <li
                    key={n}
                    className="flex items-center gap-3 text-[0.9375rem] text-ink-2"
                  >
                    <span className="size-1.5 rounded-full bg-mark" />
                    {n}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex items-center gap-4 border-y border-line-strong py-5">
                <Image
                  src={asset("/brand/avatar.png")}
                  alt="Mark Amir, founder of The Mark"
                  width={56}
                  height={56}
                  sizes="56px"
                  className="size-14 shrink-0 rounded-full bg-paper-3 object-cover"
                />
                <div>
                  <p className="text-[0.9375rem] font-medium">
                    You&rsquo;ll be talking to Mark.
                  </p>
                  <p className="text-[0.875rem] text-ink-3">
                    30 minutes, no slides, no pressure.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.24} className="mt-8 lg:hidden">
              <MarkButton href={site.calFallbackUrl} size="lg" external>
                Schedule a call
                <ArrowUpRight className="size-4" />
              </MarkButton>
            </Reveal>
          </div>

          {/* ---------- scheduler ---------- */}
          <Reveal delay={0.1} className="lg:col-span-8">
            {/* No box of our own: the calendar draws its one frame and sets its
                own height, so there's no empty space around it. */}
            <div ref={ref} className="cal-embed-shell min-h-[26rem]">
              {inView ? <CalInline /> : <Skeleton />}
            </div>

            <noscript>
              <p className="mt-4 text-[0.9375rem] text-ink-2">
                Scheduling needs JavaScript.{" "}
                <a href={site.calFallbackUrl} className="underline">
                  Book a call on Cal.com instead
                </a>
                .
              </p>
            </noscript>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
