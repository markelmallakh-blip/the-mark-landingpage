/** Section marker: a small brand tile with the index, then the name. */
export function SectionLabel({
  index,
  children,
  tone = "ink",
}: {
  index: string;
  children: string;
  tone?: "ink" | "paper";
}) {
  const onBlue = tone === "paper";
  return (
    <div
      className={`flex items-center gap-3 text-[0.9375rem] font-medium ${
        onBlue ? "text-paper" : "text-ink"
      }`}
    >
      <span
        className={`grid h-7 min-w-7 place-items-center rounded-[0.45rem] px-1.5 font-mono text-[0.6875rem] font-medium ${
          onBlue ? "bg-paper text-mark" : "bg-mark text-paper"
        }`}
      >
        {index}
      </span>
      <span>{children}</span>
    </div>
  );
}
