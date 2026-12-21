/** Podium colors: gold (the brand color), silver and bronze. */
export const RANK_MARK_PODIUM: Record<number, string> = {
  1: "bg-[var(--color-primary)] text-[var(--color-on-primary)]",
  2: "bg-[var(--color-medal-silver)] text-[var(--color-heading)]",
  3: "bg-[var(--color-medal-bronze)] text-[var(--color-heading)]",
};

/** Places off the podium. */
export const RANK_MARK_REST =
  "bg-[var(--color-surface-2)] text-[var(--color-heading)]";
