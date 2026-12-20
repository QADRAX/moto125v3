import { cva, type VariantProps } from "class-variance-authority";

/** Looks like the bare picture, not like a button. */
export const tooltipTriggerVariants = cva(
  "inline-flex cursor-default items-center justify-center rounded-sm border-0 bg-transparent p-0 text-inherit outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-focus)]",
);

export const tooltipBubbleVariants = cva(
  "pointer-events-none fixed z-[100] w-max max-w-[min(16rem,calc(100vw-1.5rem))] whitespace-pre-line rounded-md bg-[var(--color-heading)] px-3 py-1.5 text-center text-sm font-medium leading-snug text-white shadow-[var(--shadow-md)]",
);

export type TooltipBubbleVariantProps = VariantProps<
  typeof tooltipBubbleVariants
>;
