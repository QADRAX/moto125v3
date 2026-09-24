import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ImageVariantProps } from "./Image.variants.js";

/** Props for responsive images with fit and aspect-ratio helpers. */
export type ImageOwnProps = {
  /** How the image fills its box (`object-*` mapping). */
  fit?: ImageVariantProps["fit"];
  /** Preset aspect ratio; `auto` keeps intrinsic dimensions. */
  aspectRatio?: ImageVariantProps["aspectRatio"];
  /** When true, applies `w-full` in addition to variant classes. */
  fullWidth?: boolean;
  /** Additional CSS class names on the root element. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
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
