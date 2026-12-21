import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { UiLinkComponent } from "../../../../../types/link.js";
import type { FilterChipSlotMap } from "./FilterChip.styles.js";

export type FilterChipOwnProps = {
  /** Selected / pressed state. */
  selected?: boolean;
  /** Optional count suffix. */
  count?: number;
  /** When set, root renders as a link (`Link` / `a`). */
  href?: string;
  /** Host link component when `href` is set. Defaults to `"a"`. */
  Link?: UiLinkComponent | "a";
  onClick?: React.MouseEventHandler;
  children: React.ReactNode;
  /** Drawing before the words. */
  icon?: React.ReactNode;
  disabled?: boolean;
};

export type FilterChipProps = FilterChipOwnProps &
  SlotableComponentProps<FilterChipSlotMap>;
