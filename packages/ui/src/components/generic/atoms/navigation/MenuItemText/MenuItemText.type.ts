import type * as React from "react";

/** Props for non-interactive helper copy inside a menu list. */
export type MenuItemTextOwnProps = {
  /** Helper or section label text. */
  children: React.ReactNode;
  /** Additional CSS class names on the text row. */
  className?: string;
};

export type MenuItemTextProps = MenuItemTextOwnProps;
