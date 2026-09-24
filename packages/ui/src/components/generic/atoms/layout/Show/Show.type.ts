import type * as React from "react";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";

export type ShowBreakpoint = "sm" | "md" | "lg";

export type ShowOwnProps = {
  children: React.ReactNode;
  /** Show from this breakpoint and up (hidden below). */
  from?: ShowBreakpoint;
  /** Show below this breakpoint only (hidden from breakpoint up). */
  until?: ShowBreakpoint;
  className?: string;
  pt?: SpaceScale;
  pb?: SpaceScale;
  py?: SpaceScale;
  width?: LayoutSx["width"];
};

export type ShowProps = ShowOwnProps;
