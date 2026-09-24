import { cva, type VariantProps } from "class-variance-authority";

export const anchorVariants = cva("transition-colors", {
  variants: {
    variant: {
      default: "hover-primary focus-primary",
      prose:
        "text-[var(--color-primary)] underline underline-offset-2 hover:opacity-90",
      proseHeading:
        "text-[var(--color-heading)] underline underline-offset-2 hover:text-[var(--color-primary)]",
      inherit: "text-inherit no-underline hover:bg-black/5",
      /** Top-bar / drawer nav link. */
      navItem:
        "px-3 py-1.5 hover:bg-black/5 transition no-underline text-inherit inline-flex items-center leading-none",
      /** Item inside a nav dropdown panel. */
      navMenuItem:
        "block px-3 py-2 hover:bg-black/5 transition no-underline text-inherit",
      /** Drawer nav row. */
      drawerItem:
        "flex items-center gap-2 px-3 py-2 hover:bg-black/5 transition no-underline text-inherit",
      /** “Ver todos” style link. */
      seeAll:
        "hidden sm:inline-block text-sm font-heading uppercase text-[var(--color-primary)] hover:underline",
      footer: "text-sm hover-primary focus-primary",
      brand: "flex items-center gap-3 no-underline text-inherit",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type AnchorVariantProps = VariantProps<typeof anchorVariants>;
