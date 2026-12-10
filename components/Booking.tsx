"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset, site } from "@/lib/site";
import { MarkButton } from "./ui/Button";
import { ArrowUpRight } from "./ui/Marks";
import { Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

function Skeleton() {
  return (
    <div className="flex h-full min-h-[26rem] w-full flex-col gap-4 p-6">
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
  "No giant briefing document required.",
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
      className="scroll-mt-24 py-24 md:py-32 lg:py-40"
      aria-labelledby="booking-title"
    >
      <div className="container-mark">
        <Reveal>
          <SectionLabel index="06">Let&rsquo;s talk</SectionLabel>
        </Reveal>

        <h2
          id="booking-title"
          className="mt-10 font-display text-[clamp(2.75rem,6.4vw,6.5rem)] font-extrabold leading-[0.78] tracking-[-0.05em]"
        >
          <Reveal as="span" className="relative block">
            Your idea could be
          </Reveal>
          <Reveal
            as="span"
            delay={0.08}
            className="stack-cut relative z-10 block text-mark"
          >
            our next favorite.
          </Reveal>
        </h2>

        <div className="mt-14 grid gap-y-10 md:mt-16 lg:grid-cols-12 lg:gap-x-10">
          {/* ---------- invitation ---------- */}
          <div className="lg:col-span-5">
            <Reveal delay={0.08}>
              <p className="max-w-[46ch] text-lg leading-[1.5] text-ink-2 md:text-xl">
                Got a startup idea? A product that needs some UX love? Or an
                entire business process you&rsquo;re finally ready to digitalize?
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-lg font-medium md:text-xl">
                Pick a time that works for you and tell us about it.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="mt-8 space-y-1.5">
                {notes.map((n) => (
                  <li
                    key={n}
                    className="flex items-center gap-3 text-[0.9375rem] text-ink-2"
                  >
                    <span className="size-2 rounded-[2px] bg-mark" />
                    {n}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex items-center gap-4 rounded-2xl bg-paper-2 p-4">
                <Image
                  src={asset("/brand/avatar.png")}
                  alt="Mark Amir, founder of The Mark"
                  width={56}
                  height={56}
                  sizes="56px"
                  className="size-14 shrink-0 rounded-xl bg-paper-3 object-cover"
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

            <Reveal delay={0.24}>
              <div className="mt-8 lg:hidden">
                <MarkButton href={site.calFallbackUrl} size="lg" external>
                  Schedule a call
                  <ArrowUpRight className="size-4" />
                </MarkButton>
              </div>
            </Reveal>
          </div>

          {/* ---------- scheduler ---------- */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div
              ref={ref}
              className="cal-embed-shell overflow-hidden rounded-[1.75rem] border border-line bg-paper md:rounded-[2.25rem]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
                <span className="text-[0.875rem] font-medium text-ink">Book a 30-min intro</span>
                <a
                  href={site.calFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[0.875rem] text-ink-3 transition-colors hover:text-mark"
                >
                  Open in Cal.com
                  <ArrowUpRight className="size-3" />
                </a>
              </div>

              {/* Tall enough for Cal's month view; it scrolls internally past that. */}
              <div className="h-[38rem] md:h-[48rem] lg:h-[53rem]">
                {inView ? <CalInline /> : <Skeleton />}
              </div>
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
