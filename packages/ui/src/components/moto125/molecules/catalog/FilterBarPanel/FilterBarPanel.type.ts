import type * as React from "react";

export type FilterBarPanelProps = {
  children: React.ReactNode;
  /**
   * Inline inside another surface (dock / drawer): plain region, no menu.
   * Otherwise a sticky panel with a `FilterMenu` toggle.
   */
  embedded?: boolean;
  /** Toggle label for the sticky `FilterMenu` (ignored when embedded). */
  menuLabel: string;
  "aria-label"?: string;
};
