"use client";

import Image from "next/image";
import { asset } from "@/lib/site";
import { SectionLabel } from "./ui/SectionLabel";

/**
 * The rhythm break: how feedback actually goes on a project — the comments
 * every client sends, and the answer they get.
 */
const comments = [
  { from: "AK", text: "Can we make the logo bigger?" },
  { from: "SM", text: "My co-founder has one tiny comment…" },
  { from: "RH", text: "Sent you a screenshot with arrows 👆" },
  { from: "TN", text: "Okay, really the last change 👀" },
];

export function Feedback() {
  return (
    <section className="py-4 md:py-8" aria-labelledby="feedback-title">
      <div className="container-mark">
        <div data-nav="dark" className="grid items-center gap-12 rounded-mark-lg bg-ink px-6 py-16 text-paper md:px-12 md:py-20 lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-24">
          <div>
            <SectionLabel tone="paper">Feedback</SectionLabel>
            <h2
              id="feedback-title"
              className="mt-8 font-display text-[clamp(2.25rem,4.4vw,4rem)] font-bold leading-[1.02] tracking-[-0.035em]"
            >
              Got comments? We can take it.
            </h2>
            <p className="mt-6 max-w-[46ch] text-base leading-[1.65] text-paper/75 md:text-lg">
              Good design rarely lands in one go. Edits, long threads, weird
              screenshots with arrows and &ldquo;one last tiny change&rdquo; are
              all part of the process.
            </p>
          </div>

          <ul className="flex flex-col gap-3" aria-label="Typical feedback, and our reply">
            {comments.map((c, i) => (
              <li
                key={c.text}
                className={`flex max-w-[22rem] items-start gap-3 rounded-2xl rounded-bl-md bg-paper/[0.07] px-4 py-3 ${
                  i % 2 ? "ml-6 md:ml-12" : ""
                }`}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-paper/15 text-[0.6875rem] font-semibold">
                  {c.from}
                </span>
                <span className="pt-1 text-[0.9375rem] leading-snug text-paper/90">
                  {c.text}
                </span>
              </li>
            ))}
            <li className="ml-auto flex max-w-[22rem] items-start gap-3 rounded-2xl rounded-br-md bg-mark px-4 py-3">
              <span className="pt-1 text-[0.9375rem] leading-snug">
                Send them all over. We&rsquo;ll sort it out.
              </span>
              <Image
                src={asset("/brand/avatar.png")}
                alt="Mark"
                width={28}
                height={28}
                className="size-7 shrink-0 rounded-full bg-paper/20 object-cover"
              />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
