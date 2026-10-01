import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { PageFrameSlotMap } from "./PageFrame.styles.js";

export type PageFrameOwnProps = {
  /** Sticky top chrome (e.g. StickyChrome). */
  chrome?: React.ReactNode;
  /** Page body. */
  children?: React.ReactNode;
  /** Bottom pagination dock (e.g. PaginationDock). */
  pagination?: React.ReactNode;
  /** sr-only h1. */
  title?: React.ReactNode;
  titleAppearance?: "brand" | "page";
};

export type PageFrameProps = PageFrameOwnProps &
  SlotableComponentProps<PageFrameSlotMap>;
