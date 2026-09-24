import type * as React from "react";
import type { BoxProps } from "../../../atoms/layout/Box/Box.type.js";

/**
 * Props for {@link EntityGrid}: responsive grid wrapper for cards/tiles.
 */
export type EntityGridOwnProps = {
  children: React.ReactNode;
  /** Column count at the widest breakpoint (default 3). */
  columns?: 1 | 2 | 3 | 4;
  className?: string;
  classes?: { root?: string };
  slots?: { root?: React.ElementType };
  slotProps?: { root?: BoxProps };
};

export type EntityGridProps = EntityGridOwnProps;
