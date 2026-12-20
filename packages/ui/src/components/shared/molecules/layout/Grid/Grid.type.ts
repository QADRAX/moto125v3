import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { GridSlotMap } from "./Grid.styles.js";

export type GridOwnProps = {
  children: React.ReactNode;
  /**
   * Fixed column count (default 1 when `min` is omitted).
   * Mutually exclusive with `min` (auto-fill wins if both set).
   */
  columns?: 1 | 2 | 3 | 4;
  columnsSm?: 1 | 2 | 3 | 4;
  columnsMd?: 1 | 2 | 3 | 4;
  columnsLg?: 1 | 2 | 3 | 4;
  /** Auto-fill min track: sm≈140, md≈220, lg≈280. */
  min?: NonNullable<Sx["gridAutoFill"]>;
  gap?: Sx["gap"];
  mt?: NonNullable<Sx["mt"]>;
  /** When true, grid items stretch to equal row height (fixed mode). */
  itemsStretch?: boolean;
  /** Every row as tall as the tallest (fixed mode). */
  equalRows?: boolean;
  sx?: Sx;
};

export type GridProps = GridOwnProps & SlotableComponentProps<GridSlotMap>;
