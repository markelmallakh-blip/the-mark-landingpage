"use client";

import { asset, site } from "@/lib/site";
import { MarkButton } from "./ui/Button";
import { ArrowUpRight } from "./ui/Marks";
import { MaskText, Reveal } from "./ui/Reveal";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#lets-talk" },
];

export function Footer() {
  return (
    <footer className="grain relative isolate overflow-hidden bg-ink pb-8 pt-20 text-paper md:pb-10 md:pt-28">
      <div className="container-mark">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/brand/the-mark-logo.svg")}
              alt={site.name}
              width={140}
              height={35}
              className="h-6 w-auto brightness-0 invert md:h-7"
            />

            <MaskText
              as="p"
              lines={["We design digital experiences", "worth remembering."]}
              className="display-md font-display mt-8 max-w-[18ch] font-bold"
            />
          </div>

          <div className="lg:col-span-5 lg:pt-2">
            <Reveal>
              <MarkButton href="#lets-talk" size="lg" magnetic={10}>
                Have a project? Let&rsquo;s talk
                <ArrowUpRight className="size-4" />
              </MarkButton>
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-8">
              <nav aria-label="Footer">
                <p className="label-mono mb-4 text-paper/60">Menu</p>
                <ul className="space-y-2.5">
                  {nav.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="text-[0.9375rem] text-paper/85 transition-colors hover:text-paper"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className="label-mono mb-4 text-paper/60">Elsewhere</p>
                <ul className="space-y-2.5">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 text-[0.9375rem] text-paper/85 transition-colors hover:text-paper"
                      >
                        {s.label}
                        <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-paper/12 pt-6 text-[0.8125rem] text-paper/60 sm:flex-row sm:items-center sm:justify-between md:mt-24">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="label-mono">
            Made with too much Figma and just enough coffee.
          </p>
        </div>
      </div>
    </footer>
  );
}
