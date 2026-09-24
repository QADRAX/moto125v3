import { cva, type VariantProps } from "class-variance-authority";

export const anchorVariants = cva("transition-colors", {
  variants: {
    variant: {
      default:
        "text-[var(--color-heading)] hover-primary focus-primary",
      inherit: "text-inherit no-underline",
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
