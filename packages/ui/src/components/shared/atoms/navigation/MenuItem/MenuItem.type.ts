import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";
import type { MenuItemVariantProps } from "./MenuItem.variants.js";

/** Props for a navigable or selectable menu row (default `<a>`; pass `component` for app Link or `"button"`). */
export type MenuItemOwnProps = {
  /** Route or URL when rendered as a link. */
  href?: string;
  /** Label or icon content for the row. */
  children: React.ReactNode;
  /** Theme-aware layout overrides (token residual). */
  sx?: Sx;
  /** Host element (e.g. Next.js Link, `"button"`). Defaults to `"a"` when `href` is set, else `"button"`. */
  component?: React.ElementType;
  /** Selected / active chrome. */
  selected?: MenuItemVariantProps["selected"];
  /** Padding / type density. */
  density?: MenuItemVariantProps["density"];
  /** Dimmed non-interactive look. */
  disabled?: boolean;
  /** ARIA role when used as listbox option. */
  role?: string;
  /** ARIA selected for listbox options. */
  "aria-selected"?: boolean;
  "aria-expanded"?: boolean;
  "aria-haspopup"?: boolean | "menu" | "listbox" | "true" | "false";
  "aria-label"?: string;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler;
};

export type MenuItemProps = MenuItemOwnProps;
