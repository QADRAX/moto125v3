import { cva, type VariantProps } from "class-variance-authority";

/** Shared dialog rhythm: 16px inset on phones, 20px from `sm`. */
export const dialogSectionVariants = cva("", {
  variants: {
    variant: {
      header: "shrink-0 px-4 pt-4 pb-3 sm:px-5 sm:pt-5",
      /** Fixed controls under the header (e.g. a search field). */
      toolbar:
        "shrink-0 border-b border-[var(--color-border)] px-4 pb-4 sm:px-5",
      /** Scrolls when the content exceeds the dialog height. */
      body: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 sm:px-5 sm:pb-5",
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
