import type * as React from "react";

/** Props for a centered "nothing here" message (initial, empty or error). */
export type EmptyStateOwnProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Decorative icon above the title. */
  icon?: React.ReactNode;
  /** Next step: button(s) or link(s). */
  action?: React.ReactNode;
  /** `alert` announces an error; omit when a live region already speaks. */
  role?: "alert";
};

export type EmptyStateProps = EmptyStateOwnProps;
