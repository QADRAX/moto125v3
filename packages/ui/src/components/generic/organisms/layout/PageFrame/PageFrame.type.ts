import type * as React from "react";

export type PageFrameProps = {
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
