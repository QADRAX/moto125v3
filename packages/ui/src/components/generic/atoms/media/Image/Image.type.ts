import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ImageVariantProps } from "./Image.variants.js";

/** Props for responsive images with fit and aspect-ratio helpers. */
export type ImageOwnProps = ImageVariantProps & {
  className?: string;
  classes?: { root?: string };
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
