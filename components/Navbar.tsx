"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { asset, site } from "@/lib/site";
import { MarkButton } from "./ui/Button";
import { ArrowUpRight } from "./ui/Marks";
import { easeOutExpo } from "@/lib/motion";

const sectionIds = ["about", "services", "work", "why-us"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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

      <header
        className="fixed inset-x-0 top-0 z-[100]"
        style={{ height: "var(--nav-h)" }}
      >
        <div className="container-mark flex h-full items-center">
          <motion.div
            className="flex h-full w-full items-center justify-between rounded-full px-2 md:px-3"
            animate={{
              backgroundColor: scrolled
                ? "rgba(236,235,230,0.72)"
                : "rgba(236,235,230,0)",
              boxShadow: scrolled
                ? "inset 0 0 0 1px rgba(34,41,42,0.1)"
                : "inset 0 0 0 1px rgba(34,41,42,0)",
              backdropFilter: scrolled ? "blur(14px)" : "blur(0px)",
              height: scrolled ? 56 : 64,
            }}
            transition={{ duration: 0.45, ease: easeOutExpo }}
          >
            <a
              href="#top"
              className="flex shrink-0 items-center gap-2 pl-2"
              aria-label={`${site.name} — back to top`}
              data-cursor-target="cta"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset("/brand/the-mark-logo.svg")}
                alt={site.name}
                width={128}
                height={32}
                className="h-7 w-auto md:h-8"
              />
            </a>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 md:flex"
            >
              {site.nav.map((item) => {
                const id = item.href.slice(1);
                const isActive = active === id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    data-cursor-target="cta"
                    className="relative rounded-full px-3.5 py-2 text-[0.9375rem] text-ink-2 transition-colors hover:text-ink"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-[rgba(34,41,42,0.06)]"
                        transition={
                          reduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 400, damping: 34 }
                        }
                      />
                    )}
                    <span className={isActive ? "text-ink" : undefined}>
                      {item.label}
                    </span>
                  </a>
                );
              })}

              <MarkButton href="#lets-talk" size="sm" className="ml-2">
                Let&rsquo;s talk
                <ArrowUpRight className="size-3.5" />
              </MarkButton>
            </nav>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-mr-1 flex size-11 items-center justify-center rounded-full md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 block h-[1.5px] w-full rounded-full bg-ink"
                  animate={{ top: open ? 5.5 : 0, rotate: open ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: easeOutExpo }}
                />
                <motion.span
                  className="absolute left-0 block h-[1.5px] w-full rounded-full bg-ink"
                  animate={{ top: open ? 5.5 : 11, rotate: open ? -45 : 0 }}
                  transition={{ duration: 0.3, ease: easeOutExpo }}
                />
              </span>
            </button>
          </motion.div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[95] bg-paper md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: easeOutExpo }}
          >
            <nav
              aria-label="Mobile"
              className="container-mark flex h-full flex-col justify-center gap-1 pb-24"
            >
              {[...site.nav, { label: "Let's talk", href: "#lets-talk" }].map(
                (item, i) => {
                  const isCta = item.href === "#lets-talk";
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`display-md flex items-center justify-between border-b border-line py-4 font-display font-bold ${
                        isCta ? "text-mark" : ""
                      }`}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.05 + i * 0.05,
                        duration: 0.5,
                        ease: easeOutExpo,
                      }}
                    >
                      {item.label}
                      {isCta && <ArrowUpRight className="size-6" />}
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
