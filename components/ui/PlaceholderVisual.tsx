import type { Asset } from "@/lib/projects";

/**
 * Generated stand-in for project imagery.
 *
 * Deliberately abstract: it reads as a design artifact rather than pretending
 * to be a real screen from a real client. Swap it out by giving the asset a
 * `src` — see lib/projects.ts.
 */

const ratios: Record<NonNullable<Asset["ratio"]>, string> = {
  "16/10": "16 / 10",
  "4/3": "4 / 3",
  "1/1": "1 / 1",
  "3/4": "3 / 4",
  "9/16": "9 / 16",
};

function Browser({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-[7%] flex flex-col overflow-hidden rounded-xl border border-[rgba(34,41,42,0.14)] bg-[rgba(255,255,255,0.55)]">
      <div className="flex items-center gap-1.5 border-b border-[rgba(34,41,42,0.1)] px-3 py-2.5">
        <span className="size-1.5 rounded-full bg-[rgba(34,41,42,0.18)]" />
        <span className="size-1.5 rounded-full bg-[rgba(34,41,42,0.18)]" />
        <span className="size-1.5 rounded-full bg-[rgba(34,41,42,0.18)]" />
        <span className="ml-3 h-1.5 w-1/3 rounded-full bg-[rgba(34,41,42,0.1)]" />
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="hidden w-[18%] flex-col gap-2 border-r border-[rgba(34,41,42,0.1)] p-3 sm:flex">
          <span className="h-1.5 w-full rounded-full" style={{ background: accent }} />
          <span className="h-1.5 w-4/5 rounded-full bg-[rgba(34,41,42,0.13)]" />
          <span className="h-1.5 w-3/5 rounded-full bg-[rgba(34,41,42,0.13)]" />
          <span className="h-1.5 w-4/6 rounded-full bg-[rgba(34,41,42,0.13)]" />
        </div>
        <div className="grid flex-1 grid-cols-3 grid-rows-3 gap-2 p-3">
          <div className="col-span-2 row-span-2 rounded-lg" style={{ background: accent, opacity: 0.9 }} />
          <div className="rounded-lg bg-[rgba(34,41,42,0.08)]" />
          <div className="rounded-lg bg-[rgba(34,41,42,0.08)]" />
          <div className="col-span-3 rounded-lg bg-[rgba(34,41,42,0.06)]" />
        </div>
      </div>
    </div>
  );
}

function Mobile({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="flex h-[76%] w-[42%] min-w-[92px] flex-col gap-2 overflow-hidden rounded-[1.4rem] border border-[rgba(34,41,42,0.16)] bg-[rgba(255,255,255,0.6)] p-3">
        <div className="mx-auto h-1 w-8 rounded-full bg-[rgba(34,41,42,0.2)]" />
        <div className="h-[38%] rounded-lg" style={{ background: accent, opacity: 0.9 }} />
        <div className="h-1.5 w-4/5 rounded-full bg-[rgba(34,41,42,0.16)]" />
        <div className="h-1.5 w-3/5 rounded-full bg-[rgba(34,41,42,0.1)]" />
        <div className="mt-auto grid grid-cols-3 gap-1.5">
          <span className="h-5 rounded-md bg-[rgba(34,41,42,0.08)]" />
          <span className="h-5 rounded-md bg-[rgba(34,41,42,0.08)]" />
          <span className="h-5 rounded-md bg-[rgba(34,41,42,0.08)]" />
        </div>
      </div>
    </div>
  );
}

function Tiles({ accent }: { accent: string }) {
  return (
    <div className="absolute inset-[9%] grid grid-cols-4 grid-rows-3 gap-2">
      <div className="col-span-2 row-span-2 rounded-lg" style={{ background: accent, opacity: 0.92 }} />
      <div className="rounded-lg bg-[rgba(34,41,42,0.09)]" />
      <div className="row-span-2 rounded-lg bg-[rgba(34,41,42,0.06)]" />
      <div className="rounded-lg bg-[rgba(34,41,42,0.13)]" />
      <div className="col-span-2 rounded-lg bg-[rgba(34,41,42,0.06)]" />
      <div className="rounded-lg bg-[rgba(34,41,42,0.12)]" />
      <div className="rounded-lg bg-[rgba(34,41,42,0.09)]" />
    </div>
  );
}

function Flow({ accent }: { accent: string }) {
  return (
    <svg
      viewBox="0 0 200 120"
      className="absolute inset-0 size-full p-[8%]"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <g stroke="rgba(34,41,42,0.24)" strokeWidth="1" fill="none">
        <path d="M46 30h26M46 60h26M46 90h26M118 60h26" />
        <path d="M72 30c10 0 12 26 22 26M72 90c10 0 12-26 22-26" />
      </g>
      <rect x="10" y="18" width="36" height="24" rx="6" fill="rgba(34,41,42,0.09)" />
      <rect x="10" y="48" width="36" height="24" rx="6" fill="rgba(34,41,42,0.09)" />
      <rect x="10" y="78" width="36" height="24" rx="6" fill="rgba(34,41,42,0.09)" />
      <rect x="94" y="46" width="24" height="28" rx="6" fill={accent} />
      <rect x="144" y="34" width="46" height="52" rx="8" fill="rgba(34,41,42,0.14)" />
    </svg>
  );
}

const kinds = [Browser, Tiles, Flow, Mobile];

export function PlaceholderVisual({
  asset,
  accent = "var(--color-mark)",
  seed = 0,
  label = "Placeholder",
  showLabel = true,
  fill = false,
  className = "",
}: {
  asset?: Asset;
  accent?: string;
  seed?: number;
  label?: string;
  /** Hide the chip where the surrounding layout already says "placeholder". */
  showLabel?: boolean;
  /** Stretch to the parent box instead of holding its own aspect ratio. */
  fill?: boolean;
  className?: string;
}) {
  const Kind = kinds[Math.abs(seed) % kinds.length];
  const ratio = asset?.ratio ? ratios[asset.ratio] : "16 / 10";

  return (
    <div
      className={`relative isolate overflow-hidden rounded-[inherit] bg-paper-2 ${
        fill ? "size-full" : "w-full"
      } ${className}`}
      style={fill ? undefined : { aspectRatio: ratio }}
      role="img"
      aria-label={asset?.alt ?? "Placeholder visual"}
    >
      {/* baseline grid — the structure under every layout */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34,41,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,41,42,0.05) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <Kind accent={accent} />
      {showLabel && (
        <span className="label-mono absolute bottom-3 left-3 z-10 rounded-full border border-[rgba(34,41,42,0.14)] bg-paper/70 px-2.5 py-1 text-ink-3 backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}
