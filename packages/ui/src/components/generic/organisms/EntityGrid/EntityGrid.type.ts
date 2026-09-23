import type * as React from "react";
import type { BoxProps } from "../../atoms/Box/Box.type.js";

export type EntityGridOwnProps = {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4;
  className?: string;
  classes?: { root?: string };
  slots?: { root?: React.ElementType };
  slotProps?: { root?: BoxProps };
};

export type EntityGridProps = EntityGridOwnProps;
