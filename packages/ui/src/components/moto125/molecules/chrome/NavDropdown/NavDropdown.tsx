"use client";

import * as React from "react";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { ChevronDownIcon } from "../../../../generic/atoms/icons/ChevronDownIcon.js";
import { Menu } from "../../../../generic/atoms/navigation/Menu/Menu.js";
import { MenuButton } from "../../../../generic/atoms/navigation/MenuButton/MenuButton.js";
import { MenuPanel } from "../../../../generic/atoms/navigation/MenuPanel/MenuPanel.js";
import { MenuList } from "../../../../generic/atoms/navigation/MenuList/MenuList.js";
import { MenuItem } from "../../../../generic/atoms/navigation/MenuItem/MenuItem.js";
import { MenuItemText } from "../../../../generic/atoms/navigation/MenuItemText/MenuItemText.js";
import type { NavDropdownProps } from "./NavDropdown.type.js";

/**
 * Nav dropdown — composes generic Menu atoms.
 */
export function NavDropdown({ label, items }: NavDropdownProps) {
  const m = useUiMessages();
  const [open, setOpen] = React.useState(false);

  return (
    <ListItem position="relative" textTransform="uppercase">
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
                <ListItem key={link.key}>
                  <MenuItem href={link.href}>{link.label}</MenuItem>
                </ListItem>
              ))
            ) : (
              <MenuItemText>Sin tipos disponibles</MenuItemText>
            )}
          </MenuList>
        </MenuPanel>
      </Menu>
    </ListItem>
  );
}
