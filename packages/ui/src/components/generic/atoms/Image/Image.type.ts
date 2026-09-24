import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";
import type { Sx } from "../../../../utils/sx.js";
import type { ImageVariantProps } from "./Image.variants.js";

export type ImageOwnProps = ImageVariantProps & {
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
  src: string;
  alt?: string;
};

export type ImageProps<C extends React.ElementType = "img"> = PolymorphicProps<
  C,
  ImageOwnProps
>;
