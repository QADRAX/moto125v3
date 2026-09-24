import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";

/** Props for a navigable row rendered with the app {@link useUi} Link. */
export type MenuItemOwnProps = {
  /** Route or URL for the menu entry. */
  href: string;
  /** Label or icon content for the row. */
  children: React.ReactNode;
  /** Additional CSS class names on the link row. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout overrides. */
  sx?: Sx;
};

export type MenuItemProps = MenuItemOwnProps;
