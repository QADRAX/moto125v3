import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { StickyChromeSlotMap } from "./StickyChrome.styles.js";

export type StickyChromeOwnProps = {
  leading?: React.ReactNode;
  actions?: React.ReactNode;
  toolbar?: React.ReactNode;
  search?: React.ReactNode;
  /** Overlay panel (e.g. filters) — positioned against the chrome content box. */
  panel?: React.ReactNode;
  stickyTop?: string;
};

export type StickyChromeProps = StickyChromeOwnProps &
  SlotableComponentProps<StickyChromeSlotMap>;
