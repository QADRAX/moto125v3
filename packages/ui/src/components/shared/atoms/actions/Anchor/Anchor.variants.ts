import { cva, type VariantProps } from "class-variance-authority";

export const anchorVariants = cva("transition-colors", {
  variants: {
    variant: {
      default: "hover-primary focus-primary",
      inherit: "no-underline",
      breadcrumbCrumb:
        "shrink-0 whitespace-nowrap no-underline text-[length:0.82em] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)] opacity-80 transition-opacity hover:opacity-100",
      /** Link of the top bar; the bar stretches it to its whole height. */
      navItem:
        "px-4 py-1 no-underline font-heading text-[length:clamp(0.8125rem,0.9vw+0.6rem,1.125rem)] font-bold uppercase tracking-[var(--tracking-wide-1)] leading-none text-[var(--color-heading)] opacity-80 transition-opacity hover:opacity-100 hover:bg-black/5",
      /** Title link that makes its whole `ListItem interactive` row clickable. */
      stretched:
        "no-underline outline-none after:absolute after:inset-0 after:content-[''] hover:underline hover:underline-offset-2 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-[var(--color-focus)]",
      /** In-page section link in a sticky dock; underlined while current. */
      sectionNav:
        "inline-flex h-14 items-center gap-1.5 border-b-2 border-transparent px-2 sm:px-3 whitespace-nowrap no-underline font-heading text-[length:0.82em] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] outline-none hover:text-[var(--color-primary-text)] aria-[current]:border-[var(--color-primary)] aria-[current]:text-[var(--color-primary-text)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-focus)]",
      menuItem:
        "block px-4 py-2 no-underline text-inherit transition-colors hover:bg-black/5",
      taxonomyCard:
        "group relative block w-full overflow-hidden rounded-2xl shadow-[var(--shadow-sm)] no-underline text-inherit focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]",
      catalogPagination:
        "inline-flex min-w-9 items-center justify-center px-2.5 py-2 font-heading text-[length:clamp(0.75rem,0.85vw+0.55rem,1.125rem)] font-bold uppercase tracking-[var(--tracking-wide-1)] leading-none text-[var(--color-heading)] opacity-70 transition-opacity hover:opacity-100 hover:text-[var(--color-primary-text)]",
      catalogPaginationCurrent:
        "inline-flex min-w-9 items-center justify-center px-2.5 py-2 font-heading text-[length:clamp(0.75rem,0.85vw+0.55rem,1.125rem)] font-bold uppercase tracking-[var(--tracking-wide-1)] leading-none text-[var(--color-primary-text)] opacity-100",
    },
    underline: {
      none: "no-underline",
      always: "underline underline-offset-2",
      hover: "hover:underline",
    },
  },
  defaultVariants: {
    variant: "default",
    underline: "none",
  },
});

export type AnchorVariantProps = VariantProps<typeof anchorVariants>;
