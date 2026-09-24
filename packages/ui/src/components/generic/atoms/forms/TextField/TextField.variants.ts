import { cva, type VariantProps } from "class-variance-authority";

export const textFieldVariants = cva(
  "w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 font-body font-normal text-base normal-case text-[var(--color-text)] outline-none focus:ring-2 focus:ring-[var(--color-primary)]",
  {
    variants: {
      adornment: {
        /** No extra padding for adornments. */
        none: "",
        end: "pr-9",
      },
    },
    defaultVariants: {
      adornment: "none",
    },
  },
);

export type TextFieldVariantProps = VariantProps<typeof textFieldVariants>;
