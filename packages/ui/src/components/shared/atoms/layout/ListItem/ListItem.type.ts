import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";

export type ListItemOwnProps = {
  sx?: Sx;
  /** Row whose stretched link (`Anchor variant="stretched"`) covers it. */
  interactive?: boolean;
  position?: LayoutSx["position"];
  width?: LayoutSx["width"];
  textTransform?: import("../../../../../sx/types/typography.js").TypographySx["textTransform"];
};

export type ListItemProps<C extends React.ElementType = "li"> =
  PolymorphicProps<C, ListItemOwnProps>;
