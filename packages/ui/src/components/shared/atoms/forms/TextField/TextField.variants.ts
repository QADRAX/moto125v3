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
        /** Borderless field — same type as menu item labels (`label` scale). */
        menu: "rounded-none border-0 bg-transparent px-2.5 py-1.5 font-heading text-sm font-medium uppercase leading-snug tracking-[var(--tracking-wide-1)] text-[var(--color-heading)] placeholder:text-[var(--color-muted)] shadow-none focus:ring-0 focus:outline-none",
      },
    },
    defaultVariants: {
      adornment: "none",
      density: "comfortable",
    },
  },
);

export type TextFieldVariantProps = VariantProps<typeof textFieldVariants>;
