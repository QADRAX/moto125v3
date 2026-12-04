import { cva, type VariantProps } from "class-variance-authority";

export const cardVariants = cva("relative overflow-hidden", {
  variants: {
    variant: {
      elevation: "shadow-[var(--shadow-sm)] bg-[var(--color-surface)]",
      outlined: "border border-[var(--color-border)] bg-[var(--color-surface)]",
      flat: "bg-transparent shadow-none",
    },
  },
  defaultVariants: {
    variant: "flat",
  },
});

export type CardVariantProps = VariantProps<typeof cardVariants>;
