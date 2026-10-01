import { cva, type VariantProps } from "class-variance-authority";

export const selectVariants = cva(
  "font-body font-normal outline-none focus:ring-2 focus:ring-[var(--color-primary)] disabled:opacity-40",
  {
    variants: {
      size: {
        sm: "px-2 py-1 text-sm",
        md: "px-3 py-2 text-base",
      },
      variant: {
        outlined:
          "rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-heading)]",
        plain: "rounded-none border-0 bg-transparent text-inherit",
      },
    },
    defaultVariants: {
      size: "sm",
      variant: "outlined",
    },
  },
);

export type SelectVariantProps = VariantProps<typeof selectVariants>;
