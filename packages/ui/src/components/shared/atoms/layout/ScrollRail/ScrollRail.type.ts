import type * as React from "react";

/** Props for a row of choices that is swiped sideways. */
export type ScrollRailOwnProps = {
  children?: React.ReactNode;
};

export type ScrollRailProps = ScrollRailOwnProps &
  Pick<React.HTMLAttributes<HTMLElement>, "aria-label">;
