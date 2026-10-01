import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { StickyDockSlotMap } from "./StickyDock.styles.js";

export type StickyDockPlacement = "sticky" | "overlay";

export type StickyDockOwnProps = {
  leading?: React.ReactNode;
  actions?: React.ReactNode;
  toolbar?: React.ReactNode;
  search?: React.ReactNode;
  /** Overlay panel (e.g. filters) — positioned against the dock content box. */
  panel?: React.ReactNode;
  stickyTop?: string;
  /**
   * `sticky` participates in document flow (browse chrome).
   * `overlay` is fixed under `stickyTop` and does not push content (reveal docks).
   */
  placement?: StickyDockPlacement;
  /**
   * When false with `placement="overlay"`, slides the dock up (hidden).
   * Ignored for sticky placement (always shown).
   * @default true
   */
  visible?: boolean;
};

export type StickyDockProps = StickyDockOwnProps &
  SlotableComponentProps<StickyDockSlotMap>;
