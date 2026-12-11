"use client";

import { asset, site } from "@/lib/site";
import { MarkButton } from "./ui/Button";
import { ArrowUpRight } from "./ui/Marks";
import { Reveal } from "./ui/Reveal";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#lets-talk" },
];

export function Footer() {
  return (
    <footer data-nav="blue" className="relative overflow-hidden bg-mark pt-20 text-paper md:pt-28">
      <div className="container-mark">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="max-w-[16ch] font-display text-[clamp(2.25rem,4.4vw,4rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
                We design digital experiences worth remembering.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <MarkButton
                href="#lets-talk"
                variant="inverse"
                size="lg"
                className="mt-10"
              >
                Have a project? Let&rsquo;s talk
                <ArrowUpRight className="size-4" />
              </MarkButton>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:pt-3">
            <nav aria-label="Footer">
              <p className="mb-4 text-[0.8125rem] text-paper/60">Menu</p>
              <ul className="space-y-2.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-[0.9375rem] text-paper transition-opacity hover:opacity-70"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="mb-4 text-[0.8125rem] text-paper/60">Elsewhere</p>
              <ul className="space-y-2.5">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-[0.9375rem] text-paper transition-opacity hover:opacity-70"
                    >
                      {s.label}
                      <ArrowUpRight className="size-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="mb-4 text-[0.8125rem] text-paper/60">Say hello</p>
              <a
                href={`mailto:${site.email}`}
                className="break-all text-[0.9375rem] text-paper underline decoration-paper/40 underline-offset-4 transition-colors hover:decoration-paper"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>

        {/* The sign-off: the wordmark, edge to edge. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/brand/the-mark-logo.svg")}
          alt=""
          aria-hidden="true"
          width={1279}
          height={640}
          className="mt-20 w-full brightness-0 invert md:mt-28"
        />

        <div className="flex flex-col gap-2 border-t border-paper/20 py-6 text-[0.8125rem] text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Made with too much Figma and just enough coffee.</p>
        </div>
      </div>
    </footer>
  );
}
