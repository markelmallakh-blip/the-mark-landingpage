import Image from "next/image";
import type { Asset } from "@/lib/projects";
import { PlaceholderVisual } from "./PlaceholderVisual";

const ratios: Record<string, string> = {
  "16/10": "16 / 10",
  "4/3": "4 / 3",
  "1/1": "1 / 1",
  "3/4": "3 / 4",
  "9/16": "9 / 16",
};

/**
 * Renders a real image when the asset has a `src`, and a generated placeholder
 * when it doesn't — so the layout is complete before the photography is.
 */
export function AssetView({
  asset,
  accent,
  seed = 0,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  fill = false,
  showLabel = true,
  className = "",
}: {
  asset: Asset;
  accent?: string;
  seed?: number;
  sizes?: string;
  priority?: boolean;
  /** Stretch to the parent box instead of holding its own aspect ratio. */
  fill?: boolean;
  showLabel?: boolean;
  className?: string;
}) {
  if (!asset.src) {
    return (
      <PlaceholderVisual
        asset={asset}
        accent={accent}
        seed={seed}
        fill={fill}
        showLabel={showLabel}
        className={className}
      />
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[inherit] bg-paper-2 ${
        fill ? "size-full" : "w-full"
      } ${className}`}
      style={fill ? undefined : { aspectRatio: asset.ratio ? ratios[asset.ratio] : "16 / 10" }}
    >
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="object-cover"
      />
    </div>
  );
}
