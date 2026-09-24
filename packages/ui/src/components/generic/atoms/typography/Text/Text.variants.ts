import { cva, type VariantProps } from "class-variance-authority";

export const textVariants = cva("font-body", {
  variants: {
    variant: {
      body: "text-base text-[var(--color-text)]",
      muted: "text-base text-[var(--color-muted)]",
      caption: "text-sm text-[var(--color-muted)]",
      overline:
        "text-xs uppercase tracking-[var(--tracking-wide-1)] text-[var(--color-muted)]",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

export type TextVariantProps = VariantProps<typeof textVariants>;
