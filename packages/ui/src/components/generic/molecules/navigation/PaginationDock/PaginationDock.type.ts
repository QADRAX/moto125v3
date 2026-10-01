import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { PaginationDockSlotMap } from "./PaginationDock.styles.js";

export type PaginationDockOwnProps = {
  children?: React.ReactNode;
  /** When false, renders nothing. Default true when children set. */
  enabled?: boolean;
  /**
   * Extra CSS selectors that unpin the dock when intersecting
   * (besides the end sentinel).
   */
  unpinSelectors?: string[];
};

export type PaginationDockProps = PaginationDockOwnProps &
  SlotableComponentProps<PaginationDockSlotMap>;
