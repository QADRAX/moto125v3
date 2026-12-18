import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { ColorSx } from "../../../../../sx/types/color.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";

/** Props for the media slot (image, video) at the top of a card. */
export type CardMediaOwnProps = {
  /** Additional CSS class names on the media wrapper. */
  /** Theme-aware layout and color overrides. */
  sx?: Sx;
  bg?: ColorSx["bg"];
  aspectRatio?: LayoutSx["aspectRatio"];
  width?: LayoutSx["width"];
  /** `min-width: 0` so the media can shrink inside flex/grid tracks. */
  minWidthZero?: boolean;
  /**
   * Shimmer skeleton behind the image while it reveals (default `true`).
   * Pair with {@link Image} `reveal` so progressive paint stays hidden.
   */
  skeleton?: boolean;
};

export type CardMediaProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, CardMediaOwnProps>;
