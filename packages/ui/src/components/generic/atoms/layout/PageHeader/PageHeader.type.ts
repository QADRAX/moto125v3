import type * as React from "react";
import type { SpaceScale } from "../../../../../sx/types/space.js";

export type PageHeaderOwnProps = {
  children: React.ReactNode;
  className?: string;
  mt?: SpaceScale;
  mb?: SpaceScale;
  pt?: SpaceScale;
  pb?: SpaceScale;
};

export type PageHeaderProps = PageHeaderOwnProps;
