import { cva, type VariantProps } from "class-variance-authority";

export const tableRowVariants = cva("", {
  variants: {
    variant: {
      default: "",
      odd: "bg-[var(--color-surface)]",
      even: "bg-[var(--color-surface-2)]",
      header: "bg-[var(--color-surface)]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type TableRowVariantProps = VariantProps<typeof tableRowVariants>;
