import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { ImageVariantProps } from "./Image.variants.js";

/** Props for responsive images with fit and aspect-ratio helpers. */
export type ImageOwnProps = {
  /** How the image fills its box (`object-*` mapping). */
  fit?: ImageVariantProps["fit"];
  /** Preset aspect ratio; `auto` keeps intrinsic dimensions. */
  aspectRatio?: ImageVariantProps["aspectRatio"];
  /** When true, applies `w-full` in addition to variant classes. */
  fullWidth?: boolean;
  /** Token height (prefer over raw Tailwind / sx). Avoids clash with HTML `height`. */
  boxHeight?: LayoutSx["height"];
  /** Token width. Avoids clash with HTML `width`. */
  boxWidth?: LayoutSx["width"];
  boxMaxHeight?: LayoutSx["maxHeight"];
  boxMaxWidth?: LayoutSx["maxWidth"];
  /** Subtle hover scale when inside a `group` container. */
  interactive?: boolean;
  display?: LayoutSx["display"];
  /**
   * Hide until fully decoded, then ease-in fade (blocks progressive top-to-bottom paint).
   * Preloads ~800px before the viewport so the reveal can play while scrolling.
   * Default `true`. Set `false` for logos / LCP marks that must paint immediately.
   */
  reveal?: boolean;
  /**
   * Minimum ms to keep the image hidden (skeleton visible) before fade-in.
   * Applies on first load and between src changes (even when cached). Default 500.
   */
  revealMinMs?: number;
  /** Additional CSS class names on the root element. */
  className?: string;
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  /** Image URL (required). */
  src: string;
  /** Alternative text; defaults to empty string for decorative images. */
  alt?: string;
};

export type ImageProps<C extends React.ElementType = "img"> = PolymorphicProps<
  C,
  ImageOwnProps
>;
