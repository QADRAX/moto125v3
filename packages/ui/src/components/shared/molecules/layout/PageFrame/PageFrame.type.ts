import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { PageFrameSlotMap } from "./PageFrame.styles.js";

export type PageFrameOwnProps = {
  /** Sticky top dock (e.g. StickyDock). */
  chrome?: React.ReactNode;
  /** Full-width block between the dock and the body. */
  banner?: React.ReactNode;
  /** Page body. */
  children?: React.ReactNode;
  /** Bottom pagination dock (e.g. PaginationDock). */
  pagination?: React.ReactNode;
  /** sr-only h1. */
  title?: React.ReactNode;
  titleAppearance?: "brand" | "page";
  /** Full-bleed content column (no main container padding/width). */
  flush?: boolean;
};

export type PageFrameProps = PageFrameOwnProps &
  SlotableComponentProps<PageFrameSlotMap>;
