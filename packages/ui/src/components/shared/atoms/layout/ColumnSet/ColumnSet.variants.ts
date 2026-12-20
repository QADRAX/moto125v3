import { cva, type VariantProps } from "class-variance-authority";

/** Column count comes in `--columns`. */
export const columnSetVariants = cva("grid", {
  variants: {
    variant: {
      /** Phone: two per row. */
      figures:
        "gap-x-2 gap-y-6 [grid-template-columns:repeat(min(var(--columns),2),minmax(0,1fr))] md:[grid-template-columns:repeat(var(--columns),minmax(0,1fr))]",
      /** Phone: the row header takes its own line. From `md`: label column. */
      table:
        "items-center gap-x-2.5 px-2 py-2 [grid-template-columns:repeat(var(--columns),minmax(0,1fr))] md:gap-x-4 md:px-4 md:[grid-template-columns:184px_repeat(var(--columns),minmax(0,1fr))] [&>:first-child]:col-span-full md:[&>:first-child]:col-span-1",
    },
    sticky: {
      true: "sticky top-[calc(var(--moto125-header-offset,3.5rem)+3.5rem)] z-[45] items-start border-b-2 border-[var(--color-primary)] bg-[var(--color-surface)]",
      false: "",
    },
    /** Same stripes as `TableRow`. */
    striped: {
      true: "border-b border-[var(--color-border)] odd:bg-[var(--color-surface)] even:bg-[var(--color-surface-2)]",
      false: "",
    },
  },
  defaultVariants: { variant: "figures", sticky: false, striped: false },
});

export type ColumnSetVariantProps = VariantProps<typeof columnSetVariants>;
