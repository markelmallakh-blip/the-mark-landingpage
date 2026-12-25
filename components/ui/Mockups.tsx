import type { ReactNode } from "react";
import { shotRatio, type Shot } from "@/lib/projects";
import { asset } from "@/lib/site";

/**
 * Device mockups drawn in CSS, so real screens drop straight in.
 * Screens are plain <img>: the export has no image server to resize on.
 *
 * Every measurement inside a frame is in container units (cqw), so corners,
 * bezels and chrome keep the same proportions whether the device is 80px wide
 * in a card or 800px wide in a case study. Screens take the shape of the
 * screenshot itself (its real pixel size), so nothing is cropped or stretched.
 */

const frameShadow =
  "shadow-[0_0_0_1px_rgba(11,13,31,0.07),0_2px_4px_rgba(11,13,31,0.05),0_12px_24px_-8px_rgba(11,13,31,0.16),0_40px_64px_-24px_rgba(11,13,31,0.3)]";

/** A quiet browser window. With `scroll`, the whole page pans on hover. */
export function BrowserFrame({
  shot,
  url,
  scroll = false,
  ratio,
  className = "",
  priority = false,
  screen,
}: {
  shot: Shot;
  url?: string;
  /** A full-page screenshot that scrolls inside the window on hover/focus. */
  scroll?: boolean;
  /** The window's shape. Defaults to the screenshot's own, or 16:10 for a long page. */
  ratio?: string;
  className?: string;
  priority?: boolean;
  /** Replaces the screenshot, for a screen that moves by itself. */
  screen?: ReactNode;
}) {
  const long = scroll || Boolean(screen);
  return (
    <div className={`@container ${className}`}>
      <div
        className={`group/frame overflow-hidden rounded-[clamp(5px,1.5cqw,14px)] bg-paper ${frameShadow}`}
      >
        <div className="flex h-[clamp(12px,4cqw,34px)] items-center border-b border-line bg-paper px-[clamp(6px,1.7cqw,14px)]">
          <span className="flex gap-[clamp(2px,0.65cqw,6px)]" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span key={i} className="size-[clamp(3px,1cqw,9px)] rounded-full bg-ink/15" />
            ))}
          </span>
          {url && (
            <span className="mx-auto hidden max-w-[56%] truncate rounded-full bg-paper-2 px-3 py-0.5 text-[0.6875rem] leading-normal text-ink-3 @min-[34rem]:block">
              {url}
            </span>
          )}
          {/* keeps the address centred against the dots */}
          {url && <span className="hidden w-[clamp(13px,4.3cqw,39px)] @min-[34rem]:block" aria-hidden="true" />}
        </div>
        <div
          className="relative overflow-hidden bg-paper-2"
          style={{ aspectRatio: ratio ?? (long ? "16 / 10" : shotRatio(shot)) }}
          tabIndex={scroll ? 0 : undefined}
        >
          {screen ?? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={asset(shot.src)}
              alt={shot.alt}
              width={shot.w}
              height={shot.h}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              className={
                scroll
                  ? "absolute inset-x-0 top-0 w-full transition-[top,transform] duration-[7000ms] ease-in-out group-hover/frame:top-full group-hover/frame:-translate-y-full group-focus-within/frame:top-full group-focus-within/frame:-translate-y-full motion-reduce:transition-none"
                  : "absolute inset-0 size-full object-cover object-top"
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}

/** A phone: metal band, black bezel, side buttons and a dynamic island. */
export function PhoneFrame({ shot, className = "" }: { shot: Shot; className?: string }) {
  const button = "absolute w-[1.1cqw] bg-[#2b2d39]";
  return (
    <div className={`@container ${className}`}>
      <div className="relative">
        {/* side buttons */}
        <span aria-hidden="true" className={`${button} -left-[0.8cqw] top-[17%] h-[4.5%] rounded-l-full`} />
        <span aria-hidden="true" className={`${button} -left-[0.8cqw] top-[25%] h-[8%] rounded-l-full`} />
        <span aria-hidden="true" className={`${button} -left-[0.8cqw] top-[35%] h-[8%] rounded-l-full`} />
        <span aria-hidden="true" className={`${button} -right-[0.8cqw] top-[28%] h-[12%] rounded-r-full`} />

        {/* metal band */}
        <div className="relative rounded-[16.5cqw] bg-[linear-gradient(145deg,#4a4d5c_0%,#1b1c25_38%,#0e0f15_62%,#3a3c49_100%)] p-[1.1cqw] shadow-[0_2px_4px_rgba(11,13,31,0.12),0_14px_28px_-8px_rgba(11,13,31,0.3),0_44px_64px_-24px_rgba(11,13,31,0.45)]">
          {/* bezel */}
          <div className="rounded-[15.4cqw] bg-black p-[2.6cqw]">
            <div
              className="relative overflow-hidden rounded-[12.8cqw] bg-paper-2"
              style={{ aspectRatio: shotRatio(shot) }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset(shot.src)}
                alt={shot.alt}
                width={shot.w}
                height={shot.h}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover object-top"
              />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-[1.9%] h-[3.5%] w-[30%] -translate-x-1/2 rounded-full bg-black"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** A laptop, lid open: dark bezel with a camera, on an aluminium base. */
export function LaptopFrame({
  shot,
  className = "",
  priority = false,
}: {
  shot: Shot;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`@container ${className}`}>
      {/* lid */}
      <div className="relative mx-auto w-[84%] rounded-t-[2cqw] rounded-b-[0.5cqw] bg-[#0c0d12] px-[1cqw] pb-[1.1cqw] pt-[1.5cqw] shadow-[0_0_0_0.22cqw_#3b3d49]">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[0.55cqw] size-[0.45cqw] -translate-x-1/2 rounded-full bg-[#2c2e3a]"
        />
        <div
          className="relative overflow-hidden rounded-[0.5cqw] bg-paper-2"
          style={{ aspectRatio: shotRatio(shot) }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(shot.src)}
            alt={shot.alt}
            width={shot.w}
            height={shot.h}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top"
          />
        </div>
      </div>
      {/* base */}
      <div
        aria-hidden="true"
        className="relative h-[1.7cqw] rounded-b-[1.6cqw] rounded-t-[0.2cqw] bg-[linear-gradient(180deg,#eceef2_0%,#c9cbd3_45%,#9698a3_100%)]"
      >
        <span className="absolute left-1/2 top-0 h-[0.55cqw] w-[13%] -translate-x-1/2 rounded-b-[0.6cqw] bg-[#a9abb6]" />
      </div>
      <div
        aria-hidden="true"
        className="mx-[5%] -mt-[0.4cqw] h-[2.4cqw] rounded-[50%] bg-black/40 blur-[1.6cqw]"
      />
    </div>
  );
}
