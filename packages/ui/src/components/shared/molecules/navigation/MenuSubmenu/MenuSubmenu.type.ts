import type * as React from "react";
import type { SlotableComponentProps } from "../../../../../types/slots.js";
import type { SelectOption } from "../../forms/Select/Select.type.js";
import type { MenuSubmenuSlotMap } from "./MenuSubmenu.styles.js";

export type MenuSubmenuOption = SelectOption;

export type MenuSubmenuLabels = {
  back?: string;
  searchPlaceholder?: string;
  searchEmpty?: string;
  empty?: string;
  selectedCount?: string;
};

export type MenuSubmenuOwnProps = {
  /** Facet / submenu row label. */
  label: string;
  options: MenuSubmenuOption[];
  value?: string | string[];
  onChange: (next: string | string[] | undefined) => void;
  multiple?: boolean;
  searchable?: boolean;
  labels?: MenuSubmenuLabels;
  /**
   * Cascade flyout side. Default `left` (dock menus align right).
   * Ignored in narrow drill-in mode.
   */
  flyoutPlacement?: "left" | "right";
  /** Stable id for sibling exclusivity; defaults to `label`. */
  id?: string;
};

export type MenuSubmenuProps = MenuSubmenuOwnProps &
  SlotableComponentProps<MenuSubmenuSlotMap>;
