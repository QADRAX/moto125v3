import { cva, type VariantProps } from "class-variance-authority";

/** Named shell recipes previously hard-coded as TW strings on Box. */
export const boxShellVariants = cva("", {
  variants: {
    shell: {
      none: "",
      stickyChrome: "sticky z-40 w-full rounded-none",
      stickyDock:
        "sticky z-40 w-full rounded-none border-t-[3px] border-[var(--color-primary)] bg-white",
      stickyDockElevated:
        "sticky z-40 w-full rounded-none border-t-[3px] border-[var(--color-primary)] bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.1)]",
      catalogCardTitle:
        "@container/card-title flex h-10 shrink-0 min-w-0 items-center gap-1.5 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-[var(--color-heading)] transition-colors duration-200 group-hover:bg-[var(--color-primary)] group-hover:text-white",
      catalogMediaBadgeTopLeft:
        "absolute z-10 left-1.5 top-1.5 max-w-[calc(100%-0.75rem)] min-w-0 bg-black/55 px-1.5 py-0.5",
      catalogMediaBadgeTopRight:
        "absolute z-10 right-1.5 top-1.5 max-w-[calc(100%-0.75rem)] min-w-0 bg-black/55 px-1.5 py-0.5",
      /** Ranking: first place, then the others one after another (on each change). */
      rankingStagger: "ui-stagger",
      /** Panel of the other places of a ranking; its width decides the thumbs. */
      rankingPanel:
        "@container/ranking relative h-full min-w-0 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]",
      /** Inside of the ranking panel, as it scrolls. */
      rankingPanelInner: "px-4 py-1 sm:px-6",
      /** Thumb of a ranking row, only where the panel leaves room for it. */
      rankingThumb: "hidden shrink-0 @min-[26rem]/ranking:block",
      /** Seal over the top right of a catalog card, above its link. */
      catalogMediaStamp: "absolute z-20 right-1.5 top-1.5",
      catalogMediaPrice:
        "absolute z-10 top-1.5 left-1.5 max-w-[calc(100%-0.75rem)] min-w-0 bg-black/65 px-1.5 py-1",
      /** Establishes container queries for catalog tile type/badge scaling. */
      catalogCard:
        "@container/catalog-card relative flex h-full min-w-0 flex-col overflow-hidden",
    },
  },
  defaultVariants: {
    shell: "none",
  },
});

export type BoxShellVariantProps = VariantProps<typeof boxShellVariants>;
