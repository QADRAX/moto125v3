import { cva, type VariantProps } from "class-variance-authority";

export const textFieldVariants = cva(
  "w-full appearance-none rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 font-body font-normal text-base normal-case text-[var(--color-text)] outline-none focus:ring-2 focus:ring-[var(--color-primary)] [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
  {
    variants: {
      adornment: {
        /** No extra padding for adornments. */
        none: "",
        end: "pr-9",
      },
      density: {
        comfortable: "",
        /** Compact field for menus / facet search. */
        compact: "rounded-none px-2 py-1.5 text-sm focus:ring-1",
      },
    },
    defaultVariants: {
      adornment: "none",
      density: "comfortable",
    },
  },
);

export type TextFieldVariantProps = VariantProps<typeof textFieldVariants>;
