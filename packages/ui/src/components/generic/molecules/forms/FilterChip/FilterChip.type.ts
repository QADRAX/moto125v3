import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { FilterChipSlotMap } from "./FilterChip.styles.js";

export type FilterChipOwnProps = {
  /** Selected / pressed state. */
  selected?: boolean;
  /** Optional count suffix. */
  count?: number;
  /** When set, renders as a link via UiProvider Link. */
  href?: string;
  onClick?: React.MouseEventHandler;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export type FilterChipProps = FilterChipOwnProps &
  SlotableComponentProps<FilterChipSlotMap>;
