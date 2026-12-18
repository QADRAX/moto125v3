import { cva, type VariantProps } from "class-variance-authority";

/**
 * Viewport-safe panel: 12px side margins, height capped to the dynamic
 * viewport; overflow scrolls inside `DialogSection variant="body"`.
 */
export const dialogVariants = cva(
  "ui-dialog-in fixed inset-x-3 z-[1001] mx-auto flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] font-body text-base font-normal normal-case text-[var(--color-text)] shadow-[var(--shadow-dialog)] outline-none",
  {
    variants: {
      placement: {
        topCenter:
          "top-3 max-h-[calc(100dvh-1.5rem)] sm:top-[10dvh] sm:max-h-[min(42rem,80dvh)]",
        center: "top-1/2 max-h-[calc(100dvh-1.5rem)] -translate-y-1/2",
      },
      size: {
        sm: "max-w-[28rem]",
        md: "max-w-[36rem]",
        lg: "max-w-[42rem]",
      },
    },
    defaultVariants: {
      placement: "topCenter",
      size: "lg",
    },
  },
);

export type DialogVariantProps = VariantProps<typeof dialogVariants>;
