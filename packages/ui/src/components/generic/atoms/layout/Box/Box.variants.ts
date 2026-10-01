import { cva, type VariantProps } from "class-variance-authority";

/** Named shell recipes previously hard-coded as TW strings on Box. */
export const boxShellVariants = cva("", {
  variants: {
    shell: {
      none: "",
      compactHeader:
        "compact-header z-50 border-b-[3px] border-[var(--color-primary)] bg-white",
      stickyChrome:
        "sticky z-40 w-full rounded-none",
      stickyDock:
        "sticky z-40 w-full rounded-none border-t-[3px] border-[var(--color-primary)] bg-white",
      stickyDockElevated:
        "sticky z-40 w-full rounded-none border-t-[3px] border-[var(--color-primary)] bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.1)]",
      catalogCardTitle:
        "flex h-10 shrink-0 min-w-0 items-center gap-1 border-t border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[var(--color-heading)] transition-colors duration-200 group-hover:bg-[var(--color-primary)] group-hover:text-white",
      catalogMediaBadgeTopLeft:
        "absolute z-10 left-2 top-2 max-w-[min(90%,11rem)] bg-black/55 px-1.5 py-0.5",
      catalogMediaBadgeTopRight:
        "absolute z-10 right-2 top-2 max-w-[min(90%,11rem)] bg-black/55 px-1.5 py-0.5",
    },
  },
  defaultVariants: {
    shell: "none",
  },
});

export type BoxShellVariantProps = VariantProps<typeof boxShellVariants>;
