import { cva, type VariantProps } from "class-variance-authority";

export const navVariants = cva("", {
  variants: {
    variant: {
      default: "",
      /** Section links of a dock; `theme.css` sizes it on phones. */
      sections: "min-w-0",
      header:
        "font-heading text-lg font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      drawer: "overflow-y-auto p-2 font-heading uppercase",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type NavVariantProps = VariantProps<typeof navVariants>;
