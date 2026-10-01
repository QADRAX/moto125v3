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
      breadcrumbNav:
        "font-heading text-[length:clamp(0.7rem,2.6vw+0.45rem,1.125rem)] font-bold uppercase leading-none tracking-[var(--tracking-wide-1)] text-[var(--color-heading)]",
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
