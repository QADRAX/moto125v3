import type * as React from "react";
import type { PolymorphicProps } from "../../../../../types/polymorphic.js";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for the relative positioning wrapper around a trigger and floating surface. */
export type MenuAnchorOwnProps = {
  /** Theme-aware layout overrides. */
  sx?: Sx;
};

export type MenuAnchorProps<C extends React.ElementType = "div"> =
  PolymorphicProps<C, MenuAnchorOwnProps>;
