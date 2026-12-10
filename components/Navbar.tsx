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
        className={`fixed inset-x-0 top-0 z-[100] transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          scrolled || open
            ? "bg-paper/80 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-xl"
            : "bg-transparent"
        }`}
        style={{ height: "var(--nav-h)" }}
      >
        <div className="container-mark flex h-full items-center justify-between">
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
              className="h-9 w-auto md:h-10"
            />
          </a>

          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex"
          >
            {site.nav.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-[0.9375rem] font-medium transition-colors hover:text-ink ${
                    isActive ? "text-ink" : "text-ink-3"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-mark"
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 36 }
                      }
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <MarkButton href="#lets-talk" size="sm">
              Let&rsquo;s talk
              <ArrowUpRight className="size-3.5" />
            </MarkButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 flex size-11 items-center justify-center rounded-full md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className="relative block h-3 w-5">
              <motion.span
                className="absolute left-0 block h-[2px] w-full rounded-full bg-ink"
                animate={{ top: open ? 5 : 0, rotate: open ? 45 : 0 }}
                transition={{ duration: 0.3, ease: easeOutExpo }}
              />
              <motion.span
                className="absolute left-0 block h-[2px] w-full rounded-full bg-ink"
                animate={{ top: open ? 5 : 10, rotate: open ? -45 : 0 }}
                transition={{ duration: 0.3, ease: easeOutExpo }}
              />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[95] bg-paper md:hidden"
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
                      className={`flex items-center justify-between border-b border-line py-4 font-display text-[2.5rem] font-extrabold leading-none tracking-[-0.035em] ${
                        isCta ? "text-mark" : ""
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
