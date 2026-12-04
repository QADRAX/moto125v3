import { cva, type VariantProps } from "class-variance-authority";

export const tooltipBubbleVariants = cva(
  "pointer-events-none z-[100] max-w-[min(16rem,calc(100vw-1.5rem))] whitespace-pre-line rounded-md bg-[var(--color-heading)] px-2 py-1 text-center text-xs font-medium leading-snug text-white shadow-[var(--shadow-md)]",
);

export type TooltipBubbleVariantProps = VariantProps<
  typeof tooltipBubbleVariants
>;
