import type * as React from "react";

type FilterBarPanelEmbedded = {
  children: React.ReactNode;
  embedded: true;
  stickyTop?: never;
  "aria-label"?: string;
};

type FilterBarPanelSticky = {
  children: React.ReactNode;
  embedded?: false;
  /** Caller-owned sticky offset (use `MOTO125_FILTER_STICKY_TOP`). */
  stickyTop: string;
  "aria-label"?: string;
};

export type FilterBarPanelProps = FilterBarPanelEmbedded | FilterBarPanelSticky;
