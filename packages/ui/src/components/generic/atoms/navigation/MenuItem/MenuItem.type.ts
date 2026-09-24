import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for a navigable row rendered with the app {@link useUi} Link. */
export type MenuItemProps = {
  /** Route or URL for the menu entry. */
  href: string;
  children: React.ReactNode;
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};
