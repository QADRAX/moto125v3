import type * as React from "react";

/** Props for a bordered tile that is one link. */
export type LinkTileOwnProps = {
  href: string;
  /** Host link; `a` by default. */
  component?: React.ElementType;
  /** Drawing or logo over the text. */
  picture?: React.ReactNode;
  children?: React.ReactNode;
};

export type LinkTileProps = LinkTileOwnProps;
