import { cva, type VariantProps } from "class-variance-authority";

/**
 * Outer shell sits at `top-full` with `pt-2` as an invisible hover bridge
 * (margin would leave a dead zone that fires mouseleave on the parent Menu).
 * Visual chrome lives on the inner surface via {@link MenuPanel}.
 */
export const menuPanelVariants = cva(
  "absolute left-0 top-full z-50 min-w-56 pt-2 transition-[opacity,visibility]",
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

/** Inner surface chrome — atom implementation detail (not exported). */
export const menuPanelSurfaceStyles =
  "min-w-56 border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-md)] p-2";

export type MenuPanelVariantProps = VariantProps<typeof menuPanelVariants>;
