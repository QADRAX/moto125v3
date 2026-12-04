import { cva, type VariantProps } from "class-variance-authority";

export const checkboxVariants = cva(
  "shrink-0 cursor-pointer accent-[var(--color-primary)] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-sm",
  {
    variants: {
      size: {
        small: "h-3.5 w-3.5",
        medium: "h-4 w-4",
      },
    },
    defaultVariants: {
      size: "medium",
    },
  },
);

export type CheckboxVariantProps = VariantProps<typeof checkboxVariants>;
