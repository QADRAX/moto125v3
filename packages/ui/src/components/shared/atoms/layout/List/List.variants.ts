import { cva, type VariantProps } from "class-variance-authority";

export const listVariants = cva("flex list-none m-0 p-0", {
  variants: {
    direction: {
      row: "flex-row",
      column: "flex-col",
    },
    gap: {
      none: "gap-0",
      xs: "gap-1",
      sm: "gap-2",
      md: "gap-4",
      lg: "gap-6",
      xl: "gap-8",
    },
    /** Hairline between rows. */
    divided: {
      true: "divide-y divide-[var(--color-border)]",
      false: "",
    },
    justify: {
      start: "justify-start",
      center: "justify-center",
      between: "justify-between",
      end: "justify-end",
    },
    align: {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    },
  },
  defaultVariants: {
    direction: "column",
    gap: "sm",
  },
});

export type ListVariantProps = VariantProps<typeof listVariants>;
