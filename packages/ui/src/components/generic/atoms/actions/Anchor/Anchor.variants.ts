import { cva, type VariantProps } from "class-variance-authority";

export const anchorVariants = cva("transition-colors", {
  variants: {
    variant: {
      default: "hover-primary focus-primary",
      inherit: "no-underline",
      navItem:
        "px-4 py-1 no-underline text-inherit leading-none hover:bg-black/5",
      menuItem:
        "block px-4 py-2 no-underline text-inherit transition-colors hover:bg-black/5",
      taxonomyCard:
        "group relative block w-full overflow-hidden rounded-2xl shadow-[var(--shadow-sm)] no-underline text-inherit focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]",
    },
    underline: {
      none: "no-underline",
      always: "underline underline-offset-2",
      hover: "hover:underline",
    },
  },
  defaultVariants: {
    variant: "default",
    underline: "none",
  },
});

export type AnchorVariantProps = VariantProps<typeof anchorVariants>;
