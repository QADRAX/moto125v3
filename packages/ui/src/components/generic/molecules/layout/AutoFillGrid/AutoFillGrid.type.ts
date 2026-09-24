import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { AutoFillGridSlotMap } from "./AutoFillGrid.styles.js";

export type AutoFillGridOwnProps = {
  children: React.ReactNode;
  /** auto-fill min track: sm≈140, md≈220, lg≈280 */
  min?: NonNullable<Sx["gridAutoFill"]>;
  gap?: Sx["gap"];
  mt?: NonNullable<Sx["mt"]>;
  className?: string;
  sx?: Sx;
};

export type AutoFillGridProps = AutoFillGridOwnProps &
  SlotableComponentProps<AutoFillGridSlotMap>;
