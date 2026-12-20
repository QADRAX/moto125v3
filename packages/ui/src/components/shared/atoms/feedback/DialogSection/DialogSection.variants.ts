import { cva, type VariantProps } from "class-variance-authority";

/** Shared dialog rhythm: 16px inset on phones, 20px from `sm`. */
export const dialogSectionVariants = cva("", {
  variants: {
    variant: {
      header: "shrink-0 px-4 pt-4 pb-3 sm:px-5 sm:pt-5",
      /** Fixed controls under the header (e.g. a search field). */
      toolbar:
        "shrink-0 border-b border-[var(--color-border)] px-4 pb-4 sm:px-5",
      /**
       * Switch, count and search in one row. On phones the search takes the
       * place of the switch while it is used.
       */
      controls:
        "flex shrink-0 items-center gap-2.5 px-4 pt-1 pb-4 sm:gap-4 sm:px-5 sm:pb-5 [&>[role=status]]:min-w-[4.75rem] [&>[role=status]]:shrink-0 [&>[role=status]]:whitespace-nowrap max-sm:has-[input[type=search]:focus]:[&>[role=radiogroup]]:hidden max-sm:has-[input[type=search]:not(:placeholder-shown)]:[&>[role=radiogroup]]:hidden",
      /** Rows of choices that run to the right edge. */
      filters:
        "flex shrink-0 flex-col gap-3 border-b border-[var(--color-border)] pb-3 pl-3 sm:gap-4 sm:pb-4 sm:pl-5",
      /** Scrolls when the content exceeds the dialog height. */
      body: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 sm:px-5 sm:pb-5",
      /** Body whose content changes: the scrollbar always keeps its room. */
      results:
        "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-5 pb-6 [scrollbar-gutter:stable] sm:px-5 sm:pt-7 sm:pb-8",
      /** Scrolling list of full-bleed rows. */
      list: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 sm:px-3",
      footer:
        "shrink-0 border-t border-[var(--color-border)] px-4 py-3 sm:px-5",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

export type DialogSectionVariantProps = VariantProps<
  typeof dialogSectionVariants
>;
