import type * as React from "react";
import type { SpaceScale, SpaceSx } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";

export type PageHeaderOwnProps = {
  children: React.ReactNode;
  className?: string;
  mt?: SpaceScale;
  mb?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
  mx?: SpaceSx["mx"];
  maxWidth?: LayoutSx["maxWidth"];
  width?: LayoutSx["width"];
};

export type PageHeaderProps = PageHeaderOwnProps;
