import { cva, type VariantProps } from "class-variance-authority";

/** Visual variants only — interaction chrome lives on {@link ButtonBase}. */
export const iconButtonVariants = cva("transition-colors", {
  variants: {
    variant: {
      standard:
        "bg-transparent text-[var(--color-heading)] hover:bg-black/5",
      ghost: "bg-transparent border-0 text-inherit hover:bg-black/5",
      overlay:
        "rounded-full bg-white/95 text-black shadow-md hover:bg-white font-body normal-case",
    },
    size: {
      small: "h-8 w-8 !p-0",
      medium: "h-10 w-10 !p-0",
      large: "h-12 w-12 !p-0",
      /** Padding chrome for icon+label nav triggers. */
      comfortable: "px-3 py-1.5 h-auto w-auto gap-2",
    },
  },
  defaultVariants: {
    variant: "standard",
    size: "medium",
  },
});

export type IconButtonVariantProps = VariantProps<typeof iconButtonVariants>;
