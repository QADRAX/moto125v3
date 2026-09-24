import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { EntityGridSlotMap } from "./EntityGrid.styles.js";

/**
 * Props for {@link EntityGrid}: responsive grid wrapper for cards/tiles.
 */
export type EntityGridOwnProps = {
  children: React.ReactNode;
  /** Base column count (default 1). */
  columns?: 1 | 2 | 3 | 4;
  columnsSm?: 1 | 2 | 3 | 4;
  columnsMd?: 1 | 2 | 3 | 4;
  columnsLg?: 1 | 2 | 3 | 4;
  gap?: Sx["gap"];
  /** When true, grid items stretch to equal row height. */
  itemsStretch?: boolean;
  className?: string;
  sx?: Sx;
};

export type EntityGridProps = EntityGridOwnProps &
  SlotableComponentProps<EntityGridSlotMap>;
