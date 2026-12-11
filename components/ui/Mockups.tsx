import { asset } from "@/lib/site";

/**
 * Device mockups drawn in CSS, so real screens drop straight in.
 * Screens are plain <img>: the export has no image server to resize on.
 */

/** A minimal browser window. With `scroll`, the whole page pans on hover. */
export function BrowserFrame({
  src,
  alt,
  url,
  scroll = false,
  ratio = "16 / 10",
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  url?: string;
  /** A full-page screenshot that scrolls inside the window on hover/focus. */
  scroll?: boolean;
  ratio?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`group/frame overflow-hidden rounded-[0.875rem] bg-paper shadow-[0_30px_60px_-30px_rgba(11,13,31,0.45),0_0_0_1px_rgba(11,13,31,0.08)] ${className}`}
    >
      <div className="flex h-8 items-center gap-3 border-b border-line bg-paper-2 px-3.5 md:h-9">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        {url && (
          <span className="mx-auto hidden max-w-[60%] truncate rounded-md bg-paper px-3 py-0.5 text-[0.6875rem] text-ink-3 sm:block">
            {url}
          </span>
        )}
      </div>
      <div
        className="relative overflow-hidden bg-paper-2"
        style={{ aspectRatio: ratio }}
        tabIndex={scroll ? 0 : undefined}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(src)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={
            scroll
              ? "absolute inset-x-0 top-0 w-full transition-[top,transform] duration-[7000ms] ease-in-out group-hover/frame:top-full group-hover/frame:-translate-y-full group-focus-within/frame:top-full group-focus-within/frame:-translate-y-full motion-reduce:transition-none"
              : "absolute inset-0 size-full object-cover object-top"
          }
        />
      </div>
    </div>
  );
}

/** A phone with an even bezel and a dynamic-island notch. */
export function PhoneFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[2.25rem] bg-ink p-[0.45rem] shadow-[0_30px_60px_-25px_rgba(11,13,31,0.55)] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.85rem] bg-paper-2" style={{ aspectRatio: "780 / 1688" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(src)}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-top"
        />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-2 h-[1.1rem] w-[32%] -translate-x-1/2 rounded-full bg-ink"
        />
      </div>
    </div>
  );
}
