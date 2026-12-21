import type * as React from "react";

/** Props for a box whose content scrolls up and down. */
export type ScrollPaneOwnProps = {
  children?: React.ReactNode;
  /**
   * From tablets on, take the whole height of the positioned box around it
   * (whose height comes from elsewhere); on phones, stop at a fixed height.
   */
  fill?: boolean;
};

export type ScrollPaneProps = ScrollPaneOwnProps &
  Pick<React.HTMLAttributes<HTMLElement>, "aria-label">;
