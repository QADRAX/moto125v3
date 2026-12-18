import { cva, type VariantProps } from "class-variance-authority";

/**
 * Shared type scale for Text and Anchor — keep role-agnostic (no hero/nav/brand).
 * Color is separate via {@link typeColor}.
 */
export const typeScale = cva("", {
  variants: {
    scale: {
      body: "font-body text-base",
      muted: "font-body text-base",
      caption: "font-body text-sm",
      overline: "font-body text-xs uppercase tracking-[var(--tracking-wide-1)]",
      meta: "font-body text-xs",
      /** Compact heading-font label (links, section actions, chips). */
      label: "font-heading text-sm uppercase",
      /** Emphasized heading-font line without implying a heading level. */
      subtitle: "font-heading font-bold",
      /**
       * Ultra-compact nav/chrome overline (catalog docks, facet initials).
       * Prefer this over ad-hoc `text-[10px]` in molecules.
       */
      micro:
        "font-heading text-[10px] font-bold uppercase tracking-[var(--tracking-wide-1)]",
    },
  },
  defaultVariants: {
    scale: "body",
  },
});

export const typeColor = cva("", {
  variants: {
    color: {
      default: "text-[var(--color-text)]",
      muted: "text-[var(--color-muted)]",
      heading: "text-[var(--color-heading)]",
      /** Accent text: the 4.5:1 shade, not the fill color. */
      primary: "text-[var(--color-primary-text)]",
      inherit: "text-inherit",
      white: "text-white",
      whiteMuted: "text-white/90",
      whiteFaint: "text-white/85",
      whiteSoft: "text-white/70",
    },
  },
});

export type TypeScale = NonNullable<VariantProps<typeof typeScale>["scale"]>;
export type TypeColor = NonNullable<VariantProps<typeof typeColor>["color"]>;
