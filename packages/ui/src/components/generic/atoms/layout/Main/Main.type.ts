import type * as React from "react";
import type { LayoutSx } from "../../../../../sx/types/layout.js";

export type MainOwnProps = {
  children: React.ReactNode;
  className?: string;
  /** When set, applies flex growth via design tokens (e.g. `1`). */
  flex?: LayoutSx["flex"];
};

export type MainProps = MainOwnProps;
