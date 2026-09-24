import { cva, type VariantProps } from "class-variance-authority";

export const switchVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer rounded-full border-0 p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      checked: {
        true: "bg-[var(--color-primary)]",
        false: "bg-[var(--color-surface-2)]",
      },
    },
    defaultVariants: {
      checked: false,
    },
  },
);

export type SwitchVariantProps = VariantProps<typeof switchVariants>;
