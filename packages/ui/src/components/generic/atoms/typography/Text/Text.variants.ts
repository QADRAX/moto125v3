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
      brandWordmarkBar: "text-lg font-heading text-[var(--color-heading)]",
      brandWordmarkCompact:
        "text-base font-heading text-[var(--color-heading)]",
      micro: `${typeScale({ scale: "micro" })} ${typeColor({ color: "heading" })}`,
      /**
       * Sticky-dock breadcrumb rail base — children scale with `em` so fit-text works.
       */
      breadcrumbNav:
        "font-heading text-[length:clamp(0.6875rem,1.6vw+0.45rem,0.9375rem)] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /** Current crumb — ~20% larger than ancestors (inherits fit-text shrink). */
      breadcrumbCurrent:
        "font-heading text-[1.2em] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /** Filter / sort / view dock trigger labels — matches breadcrumb ancestors. */
      dockAction:
        "font-heading text-[length:clamp(0.6875rem,1.6vw+0.45rem,0.9375rem)] font-bold uppercase tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /** Results count in the dock — one step smaller than dockAction. */
      dockMeta:
        "font-heading text-[length:clamp(0.625rem,1.4vw+0.4rem,0.8125rem)] font-bold uppercase tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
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
