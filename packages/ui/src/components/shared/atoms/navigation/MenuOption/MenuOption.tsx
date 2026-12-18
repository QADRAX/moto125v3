"use client";

import * as React from "react";
import { MenuItem } from "../MenuItem/MenuItem.js";
import type { MenuOptionProps } from "./MenuOption.type.js";

/** Listbox option row for dropdown menus (facet / view / sort). */
export function MenuOption({
  children,
  selected = false,
  disabled = false,
  onClick,
  density = "compact",
}: MenuOptionProps) {
  return (
    <MenuItem
      component="button"
      type="button"
      role="option"
      aria-selected={selected}
      selected={selected}
      disabled={disabled}
      density={density}
      onClick={onClick}
    >
      {children}
    </MenuItem>
  );
}
