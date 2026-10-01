import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { FilterChipGroupSlotMap } from "./FilterChipGroup.styles.js";

export type FilterChipGroupOwnProps = {
  label?: string;
  children: React.ReactNode;
};

export type FilterChipGroupProps = FilterChipGroupOwnProps &
  SlotableComponentProps<FilterChipGroupSlotMap>;
