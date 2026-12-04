import { cva, type VariantProps } from "class-variance-authority";

export const appHeaderVariants = cva(
  "z-50 border-b-[3px] border-[var(--color-primary)] bg-white",
  {
    variants: {
      sticky: {
        true: "fixed inset-x-0 top-0",
        false: "",
      },
    },
    defaultVariants: {
      sticky: true,
    },
  },
);

export type AppHeaderVariantProps = VariantProps<typeof appHeaderVariants>;
