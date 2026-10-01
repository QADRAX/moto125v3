"use client";

import * as React from "react";
import { ListItem } from "../../../../generic/atoms/layout/ListItem/ListItem.js";
import { ChevronDownIcon } from "../../../../generic/atoms/icons/ChevronDownIcon.js";
import { MenuAnchor } from "../../../../generic/atoms/navigation/MenuAnchor/MenuAnchor.js";
import { MenuButton } from "../../../../generic/atoms/navigation/MenuButton/MenuButton.js";
import { MenuPanel } from "../../../../generic/atoms/navigation/MenuPanel/MenuPanel.js";
import { MenuList } from "../../../../generic/atoms/navigation/MenuList/MenuList.js";
import { MenuItem } from "../../../../generic/atoms/navigation/MenuItem/MenuItem.js";
import { MenuItemText } from "../../../../generic/atoms/navigation/MenuItemText/MenuItemText.js";
import type { NavDropdownProps } from "./NavDropdown.type.js";

/**
 * Nav dropdown — composes generic Menu atoms.
 * Hover previews the panel; click pins it open until outside click / Escape.
 */
export function NavDropdown({ label, items, labels, Link }: NavDropdownProps) {
  const [hovered, setHovered] = React.useState(false);
  const [pinned, setPinned] = React.useState(false);
  const rootRef = React.useRef<HTMLLIElement>(null);
  const open = hovered || pinned;

  React.useEffect(() => {
    if (!pinned) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setPinned(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPinned(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [pinned]);

  return (
    <ListItem ref={rootRef} position="relative" textTransform="uppercase">
      <MenuAnchor
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <MenuButton
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setPinned((value) => !value)}
        >
          {label.toUpperCase()}
          <ChevronDownIcon />
        </MenuButton>

        <MenuPanel open={open}>
          <MenuList>
            {items.length > 0 ? (
              items.map((link) => (
                <ListItem key={link.key} width="full">
                  <MenuItem component={Link ?? "a"} href={link.href}>
                    {link.label}
                  </MenuItem>
                </ListItem>
              ))
            ) : (
              <MenuItemText>{labels.empty}</MenuItemText>
            )}
          </MenuList>
        </MenuPanel>
      </MenuAnchor>
    </ListItem>
  );
}
