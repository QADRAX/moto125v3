"use client";

import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { FilterMenu } from "../../../../shared/molecules/forms/FilterMenu/FilterMenu.js";
import type { FilterBarPanelProps } from "./FilterBarPanel.type.js";
import { filterBarPanelBoxProps } from "./FilterBarPanel.utils.js";

/** Panel chrome for moto125 catalog filter bars (embedded region or sticky menu). */
export function FilterBarPanel({
  children,
  embedded = false,
  menuLabel,
  "aria-label": ariaLabel,
}: FilterBarPanelProps) {
  return (
    <Box {...filterBarPanelBoxProps(embedded)} aria-label={ariaLabel}>
      {embedded ? children : <FilterMenu label={menuLabel}>{children}</FilterMenu>}
    </Box>
  );
}
