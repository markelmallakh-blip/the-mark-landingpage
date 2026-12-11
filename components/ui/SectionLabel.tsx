/**
 * Section marker: just the section's name, with the brand dot.
 * `index` is accepted for compatibility but no longer printed — numbering every
 * section "01 —" was a template tell.
 */
export function SectionLabel({
  children,
  tone = "ink",
}: {
  index?: string;
  children: string;
  tone?: "ink" | "paper";
}) {
  const onDark = tone === "paper";
  return (
    <p
      className={`flex items-center gap-2.5 text-[0.9375rem] font-medium ${
        onDark ? "text-paper/85" : "text-ink-2"
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-2 rounded-full ${onDark ? "bg-paper" : "bg-mark"}`}
      />
      {children}
    </p>
  );
}
