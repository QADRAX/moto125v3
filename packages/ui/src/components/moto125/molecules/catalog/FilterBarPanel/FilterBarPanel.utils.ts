import type { BoxProps } from "../../../../shared/atoms/layout/Box/Box.type.js";
import { MOTO125_FILTER_STICKY_TOP } from "./FilterBarPanel.constants.js";

/** Box chrome for the panel: none when embedded, sticky card otherwise. */
export function filterBarPanelBoxProps(embedded: boolean): Partial<BoxProps> {
  if (embedded) return {};
  return {
    mb: "md",
    position: "sticky",
    border: "default",
    rounded: "none",
    bg: "surface",
    p: "sm",
    shadow: "md",
    style: { top: MOTO125_FILTER_STICKY_TOP, zIndex: 40 },
  };
}
