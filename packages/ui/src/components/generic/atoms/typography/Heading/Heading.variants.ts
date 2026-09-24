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
          "m-0 font-bold uppercase leading-tight text-[length:var(--text-2xl)] transition-colors text-[var(--color-heading)] mt-1 mb-2",
        cardLogoTitle:
          "m-0 font-semibold tracking-normal text-base transition-colors text-[var(--color-heading)]",
        section: "m-0 font-bold leading-tight",
        /** Pill section bar title (moto125-ui SectionHeader: text-lg). */
        sectionHeader:
          "m-0 font-bold uppercase text-lg tracking-[var(--tracking-wide-1)]",
        subsection: "m-0 font-semibold text-lg",
        hero: "m-0 font-bold uppercase leading-tight text-white drop-shadow text-2xl sm:text-3xl md:text-4xl",
        heroCompact:
          "m-0 font-bold uppercase leading-tight text-white drop-shadow text-xl",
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
