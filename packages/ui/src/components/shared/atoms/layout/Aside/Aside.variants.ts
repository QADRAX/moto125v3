import { cva, type VariantProps } from "class-variance-authority";

export const asideVariants = cva("", {
  variants: {
    variant: {
      default: "",
      drawer:
        "fixed inset-y-0 left-0 z-[1000] flex w-72 max-w-[85vw] flex-col border-r border-[var(--color-border)] bg-white transition-transform duration-[280ms] ease-[var(--ease-out)] md:hidden",
    },
    open: {
      true: "",
      false: "",
    },
  },
  compoundVariants: [
    {
      variant: "drawer",
      open: true,
      class: "translate-x-0 shadow-[var(--shadow-md)]",
    },
    {
      variant: "drawer",
      open: false,
      class: "-translate-x-full pointer-events-none",
    },
  ],
  defaultVariants: {
    variant: "default",
    open: false,
  },
});

export type AsideVariantProps = VariantProps<typeof asideVariants>;
