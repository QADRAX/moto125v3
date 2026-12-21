import { cva, type VariantProps } from "class-variance-authority";

export const navVariants = cva("", {
  variants: {
    variant: {
      default: "",
      /** Section links of a dock; `theme.css` sizes it on phones. */
      sections: "min-w-0",
      /**
       * Top bar: every item takes the whole height of the bar, side by side,
       * so the whole strip can be clicked (the dropdown and its panel too).
       */
      header:
        "self-stretch font-heading text-lg font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)] [&>ul]:h-full [&>ul]:items-stretch [&>ul>li]:flex [&>ul>li]:items-center [&>ul>li>a]:h-full [&>ul>li>a]:items-center [&>ul>li>div]:h-full [&>ul>li>div>button]:h-full",
      drawer: "overflow-y-auto p-2 font-heading uppercase",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type NavVariantProps = VariantProps<typeof navVariants>;
