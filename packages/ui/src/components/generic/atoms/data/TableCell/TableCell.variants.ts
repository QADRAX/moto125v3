import { cva, type VariantProps } from "class-variance-authority";

export const tableCellVariants = cva(
  "py-2 px-4 border-b border-[var(--color-border)]",
  {
    variants: {
      variant: {
        body: "font-semibold",
        header: "font-medium w-1/2",
      },
      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },
    },
    defaultVariants: {
      variant: "body",
      align: undefined,
    },
  },
);

export type TableCellVariantProps = VariantProps<typeof tableCellVariants>;
