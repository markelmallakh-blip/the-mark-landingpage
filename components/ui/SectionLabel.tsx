import { CornerBracket } from "./Marks";

/** Consistent editorial section marker: index + name, bracketed by the logo's corner. */
export function SectionLabel({
  index,
  children,
  tone = "ink",
}: {
  index: string;
  children: string;
  tone?: "ink" | "paper";
}) {
  const color = tone === "paper" ? "text-paper/85" : "text-ink-3";
  return (
    <div className={`label-mono flex items-center gap-2 ${color}`}>
      <CornerBracket className="size-3 shrink-0" />
      <span>{index}</span>
      <span aria-hidden="true" className="opacity-40">
        /
      </span>
      <span>{children}</span>
    </div>
  );
}
