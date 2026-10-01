import { cva, type VariantProps } from "class-variance-authority";

export const dialogVariants = cva(
  "fixed z-[1001] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)] rounded-lg p-3 font-body font-normal text-base normal-case text-[var(--color-text)]",
  {
    variants: {
      placement: {
        topCenter: "left-1/2 -translate-x-1/2 top-6 w-[min(680px,92vw)]",
        center:
          "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(680px,92vw)]",
      },
    },
    defaultVariants: {
      placement: "topCenter",
    },
  },
);

export type DialogVariantProps = VariantProps<typeof dialogVariants>;
