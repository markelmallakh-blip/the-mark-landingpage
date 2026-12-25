"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { asset, site } from "@/lib/site";
import { MarkButton } from "./ui/Button";
import { ArrowUpRight } from "./ui/Marks";
import { easeOutExpo } from "@/lib/motion";

const sectionIds = ["about", "services", "work", "why-us"];

export function Navbar() {
  /* What the bar is floating over — it has no background of its own. */
  const [under, setUnder] = useState<"dark" | "blue" | "light" | "card">("dark");
  const [open, setOpen] = useState(false);
  /* The frosted bar only shows once the page has moved under it. */
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const tone = open ? "dark" : under;
  /* "card": a white box on a dark section — dark text, but no fade, so the
     fade never paints a white strip over the dark margins around it. */
  const light = tone === "dark" || tone === "blue";

  useEffect(() => {
    /* Sample the page just below the bar's middle and colour the bar to suit. */
    const read = () => {
      setScrolled(window.scrollY > 12);
      const y = 36;
      const x = window.innerWidth / 2;
      const hit = document
        .elementsFromPoint(x, y)
        // Only the page itself counts: overlays that browser extensions and
        // embeds drop on top of everything would otherwise read as "light".
        .find((el) => !el.closest("header") && el.closest("main, footer, [data-nav]"));
      const zone = hit?.closest<HTMLElement>("[data-nav]")?.dataset.nav;
      setUnder(
        zone === "dark" || zone === "blue" || zone === "card" ? zone : "light"
      );
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  /* Highlight the section you're actually reading. */
  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5] }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  /* Close the mobile sheet on Escape, and don't let the page scroll behind it. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.dataset.scrollLocked = "true";
    return () => {
      document.removeEventListener("keydown", onKey);
      delete document.body.dataset.scrollLocked;
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-full bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200]"
      >
        Skip to content
      </a>

      {/* The logo, links and button change colour with whatever the bar is
          floating over (see data-nav on sections); the frosted glass behind
          them takes a tint of the same surface. */}
      <header className="fixed inset-x-0 top-0 z-[100] py-2 md:py-3">
        {/* No edge: the glass runs a little past the bar and melts away, so
            the page seems to go soft as it slides underneath. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[150%] backdrop-blur-lg backdrop-saturate-150 transition-[background-color,opacity] duration-300 [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_100%)] ${
            scrolled && !open ? "opacity-100" : "opacity-0"
          } ${
            tone === "blue" ? "bg-mark/45" : tone === "dark" ? "bg-ink/40" : "bg-paper/60"
          }`}
        />
        <div className="container-mark">
          <div className="flex h-14 items-center justify-between">
            <a
              href="#top"
              className="flex shrink-0 items-center"
              aria-label={`${site.name} — back to top`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/brand/the-mark-logo.svg")}
                alt={site.name}
                width={128}
                height={64}
                className={`h-8 w-auto transition-[filter] lg:h-11 duration-300 ${light ? "brightness-0 invert" : ""}`}
              />
            </a>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {site.nav.map((item) => {
                const id = item.href.slice(1);
                const isActive = active === id && !light;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors ${
                      light
                        ? "text-paper/75 hover:text-paper"
                        : isActive
                          ? "text-ink"
                          : "text-ink-3 hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-mark"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 36 }
                        }
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="hidden md:block">
              <MarkButton
                href="#lets-talk"
                size="md"
                variant={tone === "blue" ? "inverse" : "primary"}
              >
                Let&rsquo;s talk
                <ArrowUpRight className="size-3.5" />
              </MarkButton>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="flex size-11 items-center justify-center rounded-full md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className={`absolute left-0 block h-[2px] w-full rounded-full transition-colors ${light ? "bg-paper" : "bg-ink"}`}
                  animate={{ top: open ? 5 : 0, rotate: open ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: easeOutExpo }}
                />
                <motion.span
                  className={`absolute left-0 block h-[2px] w-full rounded-full transition-colors ${light ? "bg-paper" : "bg-ink"}`}
                  animate={{ top: open ? 5 : 10, rotate: open ? -45 : 0 }}
                  transition={{ duration: 0.3, ease: easeOutExpo }}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[95] bg-ink text-paper md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: easeOutExpo }}
          >
            <nav
              aria-label="Mobile"
              className="container-mark flex h-full flex-col justify-center pb-16"
            >
              {[...site.nav, { label: "Let's talk", href: "#lets-talk" }].map(
                (item, i) => {
                  const isCta = item.href === "#lets-talk";
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between border-b border-paper/15 py-4 font-display text-[2.5rem] font-bold leading-none tracking-[-0.035em] ${
                        isCta ? "text-mark-soft" : ""
                      }`}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.04 + i * 0.05,
                        duration: 0.5,
                        ease: easeOutExpo,
                      }}
                    >
                      {item.label}
                      {isCta && <ArrowUpRight className="size-7" />}
                    </motion.a>
                  );
                }
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
