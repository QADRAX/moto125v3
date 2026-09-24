"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { ChevronDownIcon } from "../../../generic/atoms/icons/icons.js";
import { Menu } from "../../../generic/atoms/Menu/Menu.js";
import { MenuButton } from "../../../generic/atoms/MenuButton/MenuButton.js";
import { MenuPanel } from "../../../generic/atoms/MenuPanel/MenuPanel.js";
import { MenuList } from "../../../generic/atoms/MenuList/MenuList.js";
import { MenuItem } from "../../../generic/atoms/MenuItem/MenuItem.js";
import { MenuItemText } from "../../../generic/atoms/MenuItemText/MenuItemText.js";
import type { NavDropdownProps } from "./NavDropdown.type.js";

/**
 * Nav dropdown — composes generic Menu atoms.
 */
export function NavDropdown({ label, items, className }: NavDropdownProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Box
      component="li"
      className={className}
      sx={{ position: "relative", textTransform: "uppercase" }}
    >
      <Menu
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={(e: React.FocusEvent) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) {
            setOpen(false);
          }
        }}
      >
        <MenuButton aria-expanded={open} aria-haspopup="menu">
          {(label ?? "Artículos").toUpperCase()}
          <ChevronDownIcon />
        </MenuButton>

        <MenuPanel open={open}>
          <MenuList>
            {items.length > 0 ? (
              items.map((link) => (
                <Box component="li" key={link.key}>
                  <MenuItem href={link.href}>{link.label}</MenuItem>
                </Box>
              ))
            ) : (
              <MenuItemText>Sin tipos disponibles</MenuItemText>
            )}
          </MenuList>
        </MenuPanel>
      </Menu>
    </Box>
  );
}
