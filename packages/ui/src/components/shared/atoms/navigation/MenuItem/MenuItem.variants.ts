import { cva, type VariantProps } from "class-variance-authority";

/** Navigable or selectable menu row chrome. */
export const menuItemVariants = cva(
  "w-full min-w-0 max-w-full text-left text-[var(--color-heading)] transition-colors no-underline outline-none focus-visible:bg-[var(--color-surface-2)]",
  {
    variants: {
      selected: {
        // Background only — labels stay heading; consumers tint icons/checks.
        true: "bg-[var(--color-primary)]/10 hover:bg-[var(--color-primary)]/15 focus-visible:bg-[var(--color-primary)]/15",
        false: "hover:bg-[var(--color-surface-2)]",
      },
      density: {
        comfortable: "block px-3 py-2",
        compact: "flex items-center gap-1.5 px-2 py-1.5 text-sm",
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
