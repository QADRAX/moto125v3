import { cva, type VariantProps } from "class-variance-authority";

/** Navigable or selectable menu row chrome. */
export const menuItemVariants = cva(
  "w-full text-left transition-colors no-underline",
  {
    variants: {
      selected: {
        true: "bg-[var(--color-primary)]/10 text-[var(--color-primary)]",
        false: "text-[var(--color-heading)] hover:bg-[var(--color-surface-2)]",
      },
      density: {
        comfortable: "block px-3 py-2",
        compact: "flex items-center gap-2.5 px-2.5 py-2 text-sm",
        option: "flex items-start gap-2 px-3 py-2",
      },
      disabled: {
        true: "opacity-40 pointer-events-none",
        false: "",
      },
    },
    defaultVariants: {
      selected: false,
      density: "comfortable",
      disabled: false,
    },
  },
);

export type MenuItemVariantProps = VariantProps<typeof menuItemVariants>;
