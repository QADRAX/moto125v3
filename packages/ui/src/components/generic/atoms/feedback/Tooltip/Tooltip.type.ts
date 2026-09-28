import type * as React from "react";

/** Props for a hover/focus tooltip around non-button content. */
export type TooltipOwnProps = {
  /** Visible tooltip copy. */
  label: string;
  children: React.ReactNode;
  className?: string;
};

export type TooltipProps = TooltipOwnProps;
