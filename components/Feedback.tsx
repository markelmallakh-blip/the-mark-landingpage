"use client";

import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { asset } from "@/lib/site";
import { easeOutExpo } from "@/lib/motion";
import { Headline, Reveal } from "./ui/Reveal";
import { Dot } from "./ui/SectionHeader";
import { SectionLabel } from "./ui/SectionLabel";

/**
 * The rhythm break: how feedback actually goes on a project — the comments
 * every client sends, and the answer they get — played out as a chat, one
 * "is typing…" at a time.
 */
type Message = { from: string; name: string; text: string; mark?: boolean };

const messages: Message[] = [
  { from: "AK", name: "Client", text: "Can we make the logo bigger?" },
  { from: "SM", name: "Client", text: "My co-founder has one tiny comment…" },
  { from: "RH", name: "Client", text: "Sent you a screenshot with arrows 👆" },
  { from: "TN", name: "Client", text: "Okay, really the last change 👀" },
  { from: "MA", name: "Mark", text: "Got them all 🙌 Already on it, new version coming your way!", mark: true },
];

/** How long each "is typing…" shows, and the pause after a message lands. */
const TYPING_MS = 1300;
const PAUSE_MS = 450;

export function Feedback() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  // The dark panel opens out from an inset card to the full width of the page.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.2"] });
  const clip = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(8% 9% 8% 9% round 14px)", "inset(0% 0% 0% 0% round 0px)"],
  );

  // The section holds still while Why us slides up over it. Taller than the
  // screen, it holds once its last line is in view instead of at the top.
  const [top, setTop] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section
      ref={ref}
      data-nav="dark"
      style={{ top }}
      className={`${reduced ? "relative" : "sticky"} flex min-h-[100lvh] flex-col justify-center text-paper`}
      aria-labelledby="feedback-title"
    >
      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { clipPath: clip }}
        className="absolute inset-0 bg-ink will-change-[clip-path]"
      />
      <div className="container-mark relative grid w-full items-center gap-12 py-24 md:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionLabel tone="paper">Feedback</SectionLabel>
          <Headline
            id="feedback-title"
            text="Comments? Bring them"
            end={<Dot />}
            className="heading-section max-w-[10ch]"
          />
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-[44ch] text-base leading-[1.6] text-paper/70 md:text-[1.0625rem]">
              Good design rarely lands in one go. Edits, long threads and
              &ldquo;one last tiny change&rdquo; are all part of the process.
            </p>
          </Reveal>
        </div>

        <ChatWindow />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function ChatWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();

  // `shown` messages are on screen; `typing` is who's typing the next one.
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState<Message | null>(null);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(messages.length);
      return;
    }
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((r) => timers.push(window.setTimeout(r, ms)));

    (async () => {
      await wait(300);
      for (let i = 0; i < messages.length; i++) {
        if (cancelled) return;
        setTyping(messages[i]);
        await wait(messages[i].mark ? TYPING_MS + 500 : TYPING_MS);
        if (cancelled) return;
        setTyping(null);
        setShown(i + 1);
        await wait(PAUSE_MS);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce]);

  return (
    // No window around it: the messages sit straight on the dark section,
    // turned a little towards the headline so the thread has some depth.
    <div ref={ref} className="w-full [perspective:1400px] lg:max-w-[36rem] lg:justify-self-end">
      {/* The invisible copy holds the full height, so the page never jumps
          while the conversation plays out. */}
      <div className="grid origin-center [transform:rotateY(-7deg)_rotateX(3deg)] motion-reduce:[transform:none] lg:[transform:rotateY(-13deg)_rotateX(5deg)_rotateZ(1deg)]">
        <ul aria-hidden="true" className="invisible col-start-1 row-start-1 flex flex-col gap-3.5">
          {messages.map((m) => (
            <Bubble key={m.text} m={m}>
              {m.text}
            </Bubble>
          ))}
        </ul>

        <ul
          role="log"
          aria-label="Typical feedback, and our reply"
          className="col-start-1 row-start-1 flex flex-col justify-end gap-3.5"
        >
          <AnimatePresence initial={false}>
            {messages.slice(0, shown).map((m) => (
              <Bubble key={m.text} m={m} animate>
                {m.text}
              </Bubble>
            ))}
            {typing && (
              <Bubble key="typing" m={typing} animate>
                <TypingDots light={typing.mark} />
                <span className="sr-only">{typing.name} is typing</span>
              </Bubble>
            )}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

function Bubble({
  m,
  animate,
  children,
}: {
  m: Message;
  animate?: boolean;
  children: ReactNode;
}) {
  const Tag = animate ? motion.li : "li";
  const motionProps = animate
    ? {
        layout: "position" as const,
        initial: { opacity: 0, y: 12, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, scale: 0.9, transition: { duration: 0.12 } },
        transition: { duration: 0.4, ease: easeOutExpo },
      }
    : {};

  const bubble =
    "px-5 py-3.5 text-[1.0625rem] leading-snug md:px-6 md:py-4 md:text-[1.3125rem]";

  if (m.mark) {
    return (
      <Tag
        {...motionProps}
        className="ml-auto flex max-w-[88%] origin-bottom-right items-end gap-3"
      >
        <span
          className={`rounded-[1.375rem] rounded-br-md bg-mark text-paper shadow-[0_18px_40px_-16px_rgba(39,50,250,0.7)] ${bubble}`}
        >
          {children}
        </span>
        <Image
          src={asset("/brand/avatar.png")}
          alt="Mark"
          width={44}
          height={44}
          className="size-9 shrink-0 rounded-full bg-paper-3 object-cover md:size-11"
        />
      </Tag>
    );
  }

  return (
    <Tag {...motionProps} className="flex max-w-[88%] origin-bottom-left items-end gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper/12 text-[0.6875rem] font-semibold text-paper/80 ring-1 ring-paper/15 md:size-11 md:text-[0.8125rem]">
        {m.from}
      </span>
      <span
        className={`rounded-[1.375rem] rounded-bl-md bg-paper text-ink shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)] ${bubble}`}
      >
        {children}
      </span>
    </Tag>
  );
}

function TypingDots({ light }: { light?: boolean }) {
  return (
    <span className="flex h-[1.3em] items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className={`size-2 rounded-full ${light ? "bg-paper" : "bg-ink-3"}`}
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}
