/**
 * A slow ticker of what we design, in big type, punctuated by the brand dot.
 * Breaks the page rhythm between the film and the first section.
 */
const words = [
  "UX design",
  "Product design",
  "Web apps",
  "Mobile apps",
  "Dashboards",
  "Design systems",
];

function Run() {
  return (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="whitespace-nowrap px-[0.9em]">{w}</span>
          <span className="size-[0.22em] shrink-0 rounded-full bg-mark" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <section aria-label="What we design" className="overflow-hidden border-y border-line-strong py-5 md:py-6">
      <ul className="sr-only">
        {words.map((w) => (
          <li key={w}>{w}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="marquee flex w-max display-condensed text-[clamp(1.5rem,2.6vw,2.25rem)] text-ink hover:[animation-play-state:paused]"
      >
        <Run />
        <Run />
      </div>
    </section>
  );
}
