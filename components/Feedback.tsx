"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { MaskText, Reveal } from "./ui/Reveal";
import { SectionLabel } from "./ui/SectionLabel";

/**
 * The rhythm break. Real feedback, floating around the section the way it
 * floats around a project — and the studio saying it's fine.
 */

type Note = {
  text: string;
  author: string;
  /** % of the band. */
  x: number;
  y: number;
  rot: number;
  /** Parallax multiplier. */
  drift: number;
  mobile?: boolean;
};

const notes: Note[] = [
  { text: "Can we make this bigger?", author: "AK", x: 3, y: 14, rot: -5, drift: 1, mobile: true },
  { text: "Can we try another direction?", author: "SM", x: 66, y: 9, rot: 4, drift: 1.5 },
  { text: "My co-founder has a tiny comment…", author: "RH", x: 71, y: 46, rot: -3, drift: 0.8 },
  { text: "Just one last change 👀", author: "TN", x: 1, y: 62, rot: 6, drift: 1.7, mobile: true },
  { text: "Can we see another option?", author: "DZ", x: 12, y: 88, rot: -4, drift: 1.2 },
  { text: "Sent you a screenshot with arrows", author: "LM", x: 62, y: 84, rot: 5, drift: 1.4 },
];

function FloatingNote({
  note,
  progress,
  index,
}: {
  note: Note;
  progress: ReturnType<typeof useSpring>;
  index: number;
}) {
  const reduced = useReducedMotion();
  const y = useTransform(progress, [0, 1], [70 * note.drift, -70 * note.drift]);

  return (
    <motion.div
      className={`absolute w-[min(15rem,62vw)] ${note.mobile ? "" : "hidden lg:block"}`}
      style={{
        left: `${note.x}%`,
        top: `${note.y}%`,
        rotate: note.rot,
        y: reduced ? 0 : y,
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: 0.1 + index * 0.07 }}
      aria-hidden="true"
    >
      <div className="flex items-start gap-2.5 rounded-2xl rounded-bl-[6px] bg-paper px-3.5 py-3 text-ink shadow-[0_16px_40px_-24px_rgba(0,0,0,0.9)]">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-mark text-[0.625rem] font-semibold text-white">
          {note.author}
        </span>
        <span className="text-[0.8125rem] leading-snug">{note.text}</span>
      </div>
    </motion.div>
  );
}

export function Feedback() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.6,
  });

  return (
    <section className="pb-8 pt-16 md:pb-12 md:pt-24" aria-labelledby="feedback-title">
      <div className="container-mark">
        <div
          ref={ref}
          className="grain relative isolate overflow-hidden rounded-[1.75rem] bg-ink px-5 py-24 text-paper md:rounded-[2.5rem] md:px-10 md:py-32 lg:py-40"
        >
          {notes.map((note, i) => (
            <FloatingNote key={note.text} note={note} progress={progress} index={i} />
          ))}

          <div className="relative z-10 mx-auto flex max-w-[42rem] flex-col items-center text-center">
            <Reveal>
              <SectionLabel index="03" tone="paper">
                Feedback
              </SectionLabel>
            </Reveal>

            <MaskText
              as="h2"
              id="feedback-title"
              lines={["Got comments?", <>We can take it. 😌</>]}
              className="display-lg font-display mt-6"
            />

            <Reveal delay={0.1}>
              <p className="display-md mt-12 font-display text-mark-soft md:mt-16">
                Send them over.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 text-base leading-[1.6] text-paper/70 md:text-lg">
                We&rsquo;re surprisingly patient with feedback. Good design
                rarely happens in one shot, so edits, discussions, weird
                screenshots with arrows, and &ldquo;one last tiny change&rdquo;
                are all part of the process.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <p className="mt-10 text-lg font-medium md:mt-12 md:text-2xl">
                We listen. We iterate. We make it better.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
