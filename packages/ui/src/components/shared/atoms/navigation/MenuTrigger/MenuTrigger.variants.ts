import { cva, type VariantProps } from "class-variance-authority";

/** Compact facet / filter trigger chrome (Select / filter bars). */
export const menuTriggerVariants = cva(
  "inline-flex h-9 items-center gap-1 rounded-none border px-2 text-xs font-medium",
  {
    variants: {
      active: {
        true: "border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary-text)]",
        false:
          "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)]",
      },
      layout: {
        icon: "min-w-9 justify-center",
        labeled: "max-w-[12rem]",
        full: "w-full max-w-none justify-between",
        fullCenter: "w-full max-w-none justify-center",
      },
    },
    defaultVariants: {
      active: false,
      layout: "icon",
    },
  },
);

export type MenuTriggerVariantProps = VariantProps<typeof menuTriggerVariants>;
