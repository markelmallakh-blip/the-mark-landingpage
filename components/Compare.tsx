import { Dot, SectionHeader } from "./ui/SectionHeader";

/**
 * DIY with AI vs. working with the studio — a compact, honest side-by-side.
 * A real <table> on desktop; on a phone each row stacks into its two answers.
 */
const rows = [
  {
    topic: "Cost",
    ai: "Subscriptions, credits and paid tools that quietly keep adding up.",
    us: "Roughly the same budget, agreed upfront. No surprise invoices.",
  },
  {
    topic: "Your time",
    ai: "Evenings lost to trial after trial, re-prompting until it looks okay.",
    us: "A few calls with us, then you get back to running your business.",
  },
  {
    topic: "Commitment",
    ai: "Nobody is accountable. When it doesn’t work, it’s back on your to-do list.",
    us: "We commit to your project and own it to launch. It never becomes another task on your list.",
  },
  {
    topic: "Your business",
    ai: "It works from a prompt — not from your users, your market or your goals.",
    us: "We start with your business and your users, and shape every flow around them.",
  },
  {
    topic: "Quality",
    ai: "Results change with every run, and nothing makes sure the whole journey works.",
    us: "Every screen is designed with intent, and every journey thought through end to end.",
  },
  {
    topic: "The look",
    ai: "The same generic layouts everyone else is generating right now.",
    us: "Tailored to your product, your brand and your people. No AI slop.",
  },
];

function Cross() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 size-4 shrink-0">
      <circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" strokeOpacity=".45" />
      <path d="M5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Brand green disc with a white tick. */
function Check() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 size-[1.125rem] shrink-0">
      <circle cx="8" cy="8" r="8" fill="#00C932" />
      <path d="M4.6 8.3l2.3 2.3 4.5-4.7" fill="none" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Compare() {
  return (
    <section
      id="compare"
      data-nav="dark"
      className="relative isolate scroll-mt-24 overflow-hidden bg-ink py-24 text-paper md:py-32"
      aria-labelledby="compare-title"
    >
      {/* Black into brand blue, with a faint grid for texture. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#03040c_0%,#0b0d1f_30%,#141aa0_72%,#2732fa_100%)]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="container-mark">
        <SectionHeader
          index="06"
          label="AI or us?"
          id="compare-title"
          tone="paper"
          title={
            <>
              Doing it yourself with AI costs about the same
              <Dot />
            </>
          }
          intro="Between subscriptions, credits and all the hours spent re-prompting, the bill ends up close to ours — just without the design thinking, the tailoring, or anyone accountable for the result."
        />

        <table className="mt-14 block w-full border-separate border-spacing-0 md:mt-16 md:table md:table-fixed">
          <caption className="sr-only">
            Doing it yourself with AI compared with working with The Mark
          </caption>
          <colgroup className="hidden md:table-column-group">
            <col className="w-[22%]" />
            <col className="w-[39%]" />
            <col className="w-[39%]" />
          </colgroup>

          <thead className="hidden md:table-header-group">
            <tr>
              <td />
              <th
                scope="col"
                className="px-6 pb-5 text-left text-[0.9375rem] font-medium text-paper/70"
              >
                Doing it yourself with AI
              </th>
              <th
                scope="col"
                data-nav="card"
                className="rounded-t-mark-lg bg-paper px-6 pb-5 pt-6 text-left text-[0.9375rem] font-semibold text-mark"
              >
                Working with The Mark
              </th>
            </tr>
          </thead>

          <tbody className="block space-y-4 md:table-row-group md:space-y-0">
            {rows.map((r, i) => {
              const last = i === rows.length - 1;
              return (
                <tr
                  key={r.topic}
                  className="block overflow-hidden rounded-mark-lg border border-paper/15 md:table-row md:overflow-visible md:rounded-none md:border-0"
                >
                  <th
                    scope="row"
                    className="block px-5 pb-1 pt-5 text-left align-top font-display text-[1.25rem] font-bold tracking-[-0.02em] text-paper md:table-cell md:border-t md:border-paper/15 md:px-0 md:py-6 md:text-[1.375rem]"
                  >
                    {r.topic}
                  </th>
                  <td className="block px-5 pb-5 pt-2 align-top text-paper/70 md:table-cell md:border-t md:border-paper/15 md:px-6 md:py-6">
                    <span className="mb-1.5 block text-[0.8125rem] font-medium md:hidden">
                      Yourself with AI
                    </span>
                    <span className="flex gap-3 text-[0.9375rem] leading-[1.55] md:text-base">
                      <Cross />
                      {r.ai}
                    </span>
                  </td>
                  <td
                    data-nav="card"
                    className={`block bg-paper px-5 py-5 align-top text-ink md:table-cell md:border-t md:border-line md:px-6 md:py-6 ${
                      last ? "md:rounded-b-mark-lg" : ""
                    }`}
                  >
                    <span className="mb-1.5 block text-[0.8125rem] font-semibold text-mark md:hidden">
                      With The Mark
                    </span>
                    <span className="flex gap-3 text-[0.9375rem] font-medium leading-[1.55] md:text-base">
                      <Check />
                      {r.us}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
