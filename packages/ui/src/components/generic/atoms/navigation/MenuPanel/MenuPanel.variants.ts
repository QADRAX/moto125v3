import { cva, type VariantProps } from "class-variance-authority";

export const menuPanelVariants = cva(
  "absolute left-0 top-full mt-2 min-w-56 z-50 border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)] p-2 transition-opacity",
  {
    variants: {
      open: {
        true: "visible opacity-100 pointer-events-auto",
        false: "invisible opacity-0 pointer-events-none",
      },
    },
    defaultVariants: {
      open: false,
    },
  },
);

export type MenuPanelVariantProps = VariantProps<typeof menuPanelVariants>;
