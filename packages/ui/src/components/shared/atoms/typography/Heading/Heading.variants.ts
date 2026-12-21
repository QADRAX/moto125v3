import { cva, type VariantProps } from "class-variance-authority";

/** Level sizes use `--text-*` theme tokens via arbitrary `text-[length:…]`. */
export const headingVariants = cva(
  "font-heading text-[var(--color-heading)] tracking-[var(--tracking-wide-1)]",
  {
    variants: {
      level: {
        1: "text-[length:var(--text-4xl)]",
        2: "text-[length:var(--text-3xl)]",
        3: "text-[length:var(--text-2xl)]",
        4: "text-[length:var(--text-xl)]",
        5: "text-[length:var(--text-lg)]",
        6: "text-[length:var(--text-base)]",
      },
      appearance: {
        default: "font-bold",
        page: "m-0 font-bold uppercase text-[length:var(--text-2xl)]",
        card: "m-0 font-semibold tracking-normal",
        cardEmphasis:
          "m-0 font-bold uppercase leading-tight text-[length:var(--text-lg)] transition-colors text-[var(--color-heading)]",
        cardEmphasisLarge:
          "m-0 font-bold uppercase leading-tight text-[length:var(--text-lg)] sm:text-[length:var(--text-2xl)] transition-colors text-[var(--color-heading)] sm:mt-1 sm:mb-2",
        cardLogoTitle:
          // Same order as breadcrumb rail; cqi keeps dense grid tiles readable.
          "m-0 block min-w-0 font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[length:clamp(0.8125rem,6.5cqi,1.125rem)] transition-colors text-inherit",
        /** Catalog / related list row title — uppercase, viewport-aware. */
        listTitle:
          "m-0 block min-w-0 font-bold uppercase leading-snug tracking-[var(--tracking-wide-1)] text-[length:clamp(0.8125rem,0.85vw+0.55rem,1.0625rem)] text-[var(--color-heading)]",
        /** Dialog title: 20px, one step over body. */
        dialog: "m-0 font-bold leading-tight text-xl",
        /** Search row title: listTitle that wraps, 16px and tight. */
        rowTitle:
          "m-0 min-w-0 font-bold uppercase leading-tight tracking-[var(--tracking-wide-1)] text-[16px] text-[var(--color-heading)]",
        section: "m-0 font-bold leading-tight",
        /** Plain page-section title (`SectionHeading`): 22–26px. */
        sectionTitle:
          "m-0 font-bold leading-tight tracking-normal text-[length:clamp(1.375rem,1vw+1.1rem,1.625rem)]",
        /** Pill section bar title (moto125-ui SectionHeader: text-lg). */
        sectionHeader:
          "m-0 font-bold uppercase text-lg tracking-[var(--tracking-wide-1)]",
        subsection: "m-0 font-semibold text-lg",
        hero: "m-0 font-bold uppercase leading-tight text-white drop-shadow text-2xl sm:text-3xl md:text-4xl",
        /**
         * Article immersive hero — short measure + tight leading on small
         * viewports for a taller title block; from `md` matches classic `hero`.
         */
        heroArticle:
          "m-0 max-w-[15ch] text-left font-bold uppercase leading-[0.95] tracking-[var(--tracking-wide-1)] text-white drop-shadow text-[length:clamp(1.85rem,7.5vw,2.75rem)] md:max-w-none md:leading-tight md:text-4xl",
        heroCompact:
          "m-0 font-bold uppercase leading-tight text-white drop-shadow text-xl",
        /** Visible title of a full-width page band. */
        band: "m-0 font-bold uppercase leading-none text-[length:var(--text-4xl)]",
        /** Title of a page section that opens with SectionIntro. */
        display:
          "m-0 font-bold uppercase leading-[1.05] tracking-[var(--tracking-wide-1)] text-[length:clamp(1.5rem,1.1vw+1.15rem,2.125rem)]",
        /** Group title over a heavy rule. */
        ruled:
          "m-0 border-b-2 border-[var(--color-heading)] pt-8 pb-2.5 font-bold text-[22px] leading-tight",
        brand: "m-0 font-semibold leading-tight text-[length:var(--text-3xl)]",
      },
    },
    defaultVariants: {
      level: 2,
      appearance: "default",
    },
  },
);

export const levelToTag = {
  1: "h1",
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
} as const;

export type HeadingVariantProps = VariantProps<typeof headingVariants>;
