import { cva, type VariantProps } from "class-variance-authority";

/** Visual variants only — interaction chrome lives on {@link ButtonBase}. */
export const iconButtonVariants = cva("transition-colors", {
  variants: {
    variant: {
      standard:
        "rounded-md bg-transparent text-[var(--color-heading)] hover:bg-[var(--color-surface-2)]",
      ghost:
        "rounded-md bg-transparent border-0 text-inherit hover:bg-[var(--color-surface-2)]",
      overlay:
        "rounded-full bg-[var(--color-surface)]/95 text-[var(--color-heading)] shadow-[var(--shadow-md)] hover:bg-[var(--color-surface)] font-body normal-case",
    },
    size: {
      small: "h-8 w-8 !p-0",
      medium: "h-10 w-10 !p-0",
      large: "h-12 w-12 !p-0",
      /** Padding chrome for icon+label nav triggers. */
      comfortable: "px-3 py-1.5 h-auto w-auto gap-1.5 overflow-visible",
      /** Tight bottom-aligned trigger for marks/logos that overhang the dock. */
      mark: "px-0.5 py-0 h-auto w-auto gap-1.5 overflow-visible self-end",
    },
    active: {
      true: "text-[var(--color-primary-text)]",
      false: "",
    },
  },
  defaultVariants: {
    variant: "standard",
    size: "medium",
    active: false,
  },
});

export type IconButtonVariantProps = VariantProps<typeof iconButtonVariants>;
