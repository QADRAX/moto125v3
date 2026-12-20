import { cva, type VariantProps } from "class-variance-authority";

export const textFieldVariants = cva(
  "w-full appearance-none rounded-md border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-2 font-body font-normal text-base normal-case text-[var(--color-text)] outline-none transition-colors placeholder:text-[var(--color-muted)] hover:border-[var(--color-heading)] focus:border-[var(--color-focus)] focus:ring-1 focus:ring-[var(--color-focus)] disabled:cursor-not-allowed disabled:bg-[var(--color-surface-2)] disabled:text-[var(--color-muted)] disabled:hover:border-[var(--color-border-strong)] [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
  {
    variants: {
      adornment: {
        /** No extra padding for adornments. */
        none: "",
        end: "pr-9",
      },
      /** Leading icon inset. */
      start: {
        true: "pl-9",
        false: "",
      },
      density: {
        comfortable: "",
        /** 48px search box. 16px text: iOS zooms the page on anything smaller. */
        large: "h-12 text-[16px]",
        /** 44px touch field without outline, same text size. */
        touch:
          "h-11 rounded-full border-transparent bg-[var(--color-surface-2)] text-[16px] placeholder-shown:pr-3 hover:border-transparent",
        /** Compact field for menus / facet search. */
        compact: "rounded-none px-2 py-1.5 text-sm focus:ring-1",
        /** Borderless field — same type as menu item labels (`label` scale). */
        menu: "rounded-none border-0 bg-transparent px-2.5 py-1.5 font-heading text-sm font-medium uppercase leading-snug tracking-[var(--tracking-wide-1)] text-[var(--color-heading)] placeholder:text-[var(--color-muted)] shadow-none focus:ring-0 focus:outline-none",
      },
    },
    compoundVariants: [
      { density: "large", start: true, class: "pl-11" },
      { density: "large", adornment: "end", class: "pr-12" },
    ],
    defaultVariants: {
      adornment: "none",
      start: false,
      density: "comfortable",
    },
  },
);

export type TextFieldVariantProps = VariantProps<typeof textFieldVariants>;
