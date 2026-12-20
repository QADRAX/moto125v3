import { cva, type VariantProps } from "class-variance-authority";
import { typeColor, typeScale } from "../shared/typeScale.js";

/**
 * Generic text presets. Domain looks (hero, nav, brand wordmark) belong in
 * domain atoms — not here.
 */
export const textVariants = cva("", {
  variants: {
    variant: {
      body: `${typeScale({ scale: "body" })} ${typeColor({ color: "default" })}`,
      muted: `${typeScale({ scale: "muted" })} ${typeColor({ color: "muted" })}`,
      caption: `${typeScale({ scale: "caption" })} ${typeColor({ color: "muted" })}`,
      overline: `${typeScale({ scale: "overline" })} ${typeColor({ color: "muted" })}`,
      meta: `${typeScale({ scale: "meta" })} ${typeColor({ color: "muted" })}`,
      label: `${typeScale({ scale: "label" })} ${typeColor({ color: "primary" })}`,
      subtitle: `${typeScale({ scale: "subtitle" })} ${typeColor({ color: "heading" })}`,
      /** Price headline on a product page. */
      price:
        "text-[length:var(--text-3xl)] font-heading font-bold leading-none text-[var(--color-heading)]",
      /** Price over the photo of a card; grows with the card. */
      priceChip:
        "font-heading text-sm font-bold leading-none whitespace-nowrap tabular-nums text-white @min-[17rem]/catalog-card:text-base",
      /** Big measured figure; digits keep their width while they change. */
      figure:
        "font-heading text-[length:var(--text-xl)] font-bold leading-none whitespace-nowrap tabular-nums text-[var(--color-heading)]",
      /** Name over a narrow table column. */
      columnName:
        "font-heading text-[13px] font-bold break-words leading-tight text-[var(--color-heading)] md:text-base md:leading-tight",
      brandWordmarkBar: "text-lg font-heading text-[var(--color-heading)]",
      brandWordmarkCompact:
        "text-base font-heading text-[var(--color-heading)]",
      micro: `${typeScale({ scale: "micro" })} ${typeColor({ color: "heading" })}`,
      /**
       * Sticky-dock breadcrumb rail — current crumb size; ancestors use `em`
       * via breadcrumbCrumb. Fit-text shrinks the rail inside the 50% dock slot.
       */
      breadcrumbNav:
        "font-heading text-[length:clamp(0.8125rem,0.9vw+0.6rem,1.125rem)] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /** Current crumb — full rail size (ancestors are smaller via Anchor). */
      breadcrumbCurrent:
        "font-heading text-[1em] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /**
       * Dock action labels — same size/color as clickable breadcrumb crumbs
       * (0.82em of [data-page-chrome-actions] / breadcrumb rail). Visibility
       * when `inlineFrom` is set is CSS media-query driven (`data-ui-inline-from`).
       */
      dockAction:
        "font-heading text-[length:0.82em] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /** Results count in the dock — one step smaller than dockAction. */
      dockMeta:
        "font-heading text-[length:clamp(0.6875rem,0.7vw+0.5rem,0.9375rem)] font-bold uppercase tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /** Catalog list row subtitle / meta — uppercase muted chrome. */
      listMeta:
        "font-heading text-[length:clamp(0.625rem,0.55vw+0.45rem,0.75rem)] font-bold uppercase tracking-[var(--tracking-wide-1)] text-[var(--color-muted)] leading-snug",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

/** Optional tone override for Text / Anchor (applied after variant). */
export const textColorOverride = typeColor;

export const textWeightVariants = cva("", {
  variants: {
    weight: {
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
  },
});

export type TextVariantProps = VariantProps<typeof textVariants> & {
  color?: VariantProps<typeof typeColor>["color"];
  weight?: VariantProps<typeof textWeightVariants>["weight"];
};
