import { cva, type VariantProps } from "class-variance-authority";

/**
 * Absolute dropdown surface for catalog/filter menus.
 * Distinct from hover {@link MenuPanel}: shown only when open (no opacity bridge).
 *
 * Side placements (`left`/`right`) own their horizontal pin — do not combine with
 * `align` left/right or `right-auto` will cancel `right-full` in the cascade.
 */
export const menuSurfaceVariants = cva(
  // overflow-x-hidden so long labels truncate; nested flyouts portal to body
  "absolute z-[60] flex flex-col overflow-x-hidden overflow-y-visible rounded-none border border-[var(--color-border)] bg-[var(--color-surface)] shadow-md py-1",
  {
    variants: {
      placement: {
        bottom: "top-full mt-1",
        top: "bottom-full mb-1",
        /** Nested flyout LEFT of the row (dock actions are top-right). */
        left: "right-full left-auto top-0 mr-1",
        /** Nested flyout RIGHT of the row. */
        right: "left-full right-auto top-0 ml-1",
        /** Drill-in: cover parent surface. */
        cover: "inset-0 m-0 left-0 right-0 top-0 bottom-0 overflow-hidden",
        /**
         * Position via inline `top`/`left` (fixed). Used for cascade
         * submenus so ancestor `overflow:auto` cannot clip them.
         */
        anchored: "!fixed m-0 top-auto right-auto bottom-auto left-auto",
      },
      align: {
        left: "left-0 right-auto",
        right: "right-0 left-auto",
        stretch: "left-0 right-0 w-full",
      },
      size: {
        sm: "min-w-[12rem]",
        md: "min-w-[14rem]",
        facet: "w-[min(13rem,calc(100vw-1.5rem))]",
        facetSearch: "w-[min(13rem,calc(100vw-1.5rem))]",
        full: "w-full",
        cover: "w-full h-full max-h-none min-w-0",
      },
    },
    defaultVariants: {
      placement: "bottom",
      align: "left",
      size: "md",
    },
  },
);

export type MenuSurfaceVariantProps = VariantProps<typeof menuSurfaceVariants>;
