import { cva, type VariantProps } from "class-variance-authority";

export const footerVariants = cva("", {
  variants: {
    variant: {
      /** Site chrome: primary top rule + surface background (flush to main / pagination). */
      site: "border-t-2 border-[var(--color-primary)] bg-[var(--color-surface)]",
      /** Landmark only — no site chrome. */
      plain: "",
      /** Embedded chrome: surface fill without site top rule. */
      embedded: "bg-[var(--color-surface)]",
    },
  },
  defaultVariants: {
    variant: "site",
  },
});

export type FooterVariantProps = VariantProps<typeof footerVariants>;
