import { cva, type VariantProps } from "class-variance-authority";

/**
 * Absolute dropdown surface for catalog/filter menus.
 * Distinct from hover {@link MenuPanel}: shown only when open (no opacity bridge).
 */
export const menuSurfaceVariants = cva(
  "absolute z-[60] flex flex-col overflow-hidden rounded-none border border-[var(--color-border)] bg-[var(--color-surface)] shadow-md py-1",
  {
    variants: {
      placement: {
        bottom: "top-full mt-1",
        top: "bottom-full mb-1",
      },
      align: {
        left: "left-0",
        right: "right-0",
        stretch: "left-0 right-0 w-full",
      },
      size: {
        sm: "min-w-[14rem] max-h-72",
        md: "min-w-[16rem] max-h-80",
        facet: "w-[min(20rem,calc(100vw-2rem))] max-h-72",
        facetSearch: "w-[min(20rem,calc(100vw-2rem))] max-h-80",
        full: "w-full max-h-80",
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
