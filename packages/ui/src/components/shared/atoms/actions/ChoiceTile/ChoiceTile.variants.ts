import { cva, type VariantProps } from "class-variance-authority";

export const choiceTileVariants = cva(
  "cursor-pointer font-heading font-bold text-[var(--color-heading)] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-focus)]",
  {
    variants: {
      variant: {
        /** Drawing over its name. */
        picture:
          "flex min-h-[104px] w-full flex-col items-center justify-center gap-1.5 border-0 bg-transparent px-1 py-2 text-center text-base leading-tight font-semibold hover:bg-[var(--color-surface-2)]",
        /** Drawing over its name, in a scrolling rail. */
        drawing:
          "flex min-w-[76px] shrink-0 flex-col items-center gap-0.5 border-0 border-b-2 border-transparent bg-transparent px-1.5 pt-1 pb-1.5 text-center text-[13px] leading-none font-semibold whitespace-nowrap hover:text-[var(--color-primary-text)] sm:min-w-[88px]",
        /** Logo only, in a scrolling rail. */
        logo: "flex h-11 w-20 shrink-0 items-center justify-center border-0 border-b-2 border-transparent bg-transparent p-0 text-[13px]",
        /** Empty place in a grid of cards. */
        add: "flex min-h-24 flex-col items-center justify-center gap-2 border border-dashed border-[var(--color-border-strong)] bg-transparent p-4 text-center text-sm uppercase hover:border-[var(--color-primary)] hover:text-[var(--color-primary-text)]",
      },
      /** Takes the whole row on phones. */
      wide: { true: "col-span-full md:col-span-1", false: "" },
      pressed: {
        true: "border-[var(--color-primary)] text-[var(--color-primary-text)]",
        false: "",
      },
      dimmed: { true: "opacity-45 hover:opacity-100", false: "" },
    },
    defaultVariants: {
      variant: "picture",
      wide: false,
      pressed: false,
      dimmed: false,
    },
  },
);

export type ChoiceTileVariantProps = VariantProps<typeof choiceTileVariants>;
