import type * as React from "react";
import type { PolymorphicProps } from "../../../../types/polymorphic.js";

export type ImageOwnProps = {
  className?: string;
  classes?: { root?: string };
  src: string;
  alt?: string;
};

export type ImageProps<C extends React.ElementType = "img"> = PolymorphicProps<
  C,
  ImageOwnProps
>;
