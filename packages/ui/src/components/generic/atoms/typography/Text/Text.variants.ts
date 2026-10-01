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
       * Sticky-dock / breadcrumb rail — responsive heading font (ancestors + sep).
       * Scales down on narrow viewports; caps below header nav `text-lg`.
       */
      breadcrumbNav:
        "font-heading text-[length:clamp(0.6875rem,1.6vw+0.45rem,0.9375rem)] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /** Current crumb — closer to header nav (`text-lg`) with the same clamp family. */
      breadcrumbCurrent:
        "font-heading text-[length:clamp(0.8125rem,2vw+0.5rem,1.125rem)] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
      /** Filter / sort / view dock trigger labels — matches breadcrumb ancestors. */
      dockAction:
        "font-heading text-[length:clamp(0.6875rem,1.6vw+0.45rem,0.9375rem)] font-bold uppercase tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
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
