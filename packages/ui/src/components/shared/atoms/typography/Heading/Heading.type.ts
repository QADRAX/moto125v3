import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { TypographyOwnProps } from "../../../../../types/typography.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { HeadingVariantProps } from "./Heading.variants.js";
import type { TypeColor } from "../shared/typeScale.js";

/** Props for semantic headings (`h1`–`h6`) with level-based typography. */
export type HeadingOwnProps = TypographyOwnProps & {
  /** Maps to `h1`–`h6` tag and `--text-*` size token. */
  level?: HeadingVariantProps["level"];
  /** Product appearance (page/card/section/hero) — prefer over sx typography. */
  appearance?: HeadingVariantProps["appearance"];
  /** Text color token (prefer over sx color). */
  tone?: TypeColor;
  mt?: SpaceScale;
  mb?: SpaceScale;
  lineClamp?: LayoutSx["lineClamp"];
  leading?: "none" | "tight" | "relaxed";
  truncate?: boolean;
  minWidthZero?: boolean;
  visibility?: LayoutSx["visibility"];
};

export type HeadingProps<C extends React.ElementType = "h2"> = PolymorphicProps<
  C,
  HeadingOwnProps
>;
