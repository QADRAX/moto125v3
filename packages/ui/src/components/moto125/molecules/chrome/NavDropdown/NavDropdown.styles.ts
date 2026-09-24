import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Menu } from "../../../../generic/atoms/navigation/Menu/Menu.js";
import { MenuButton } from "../../../../generic/atoms/navigation/MenuButton/MenuButton.js";
import { MenuPanel } from "../../../../generic/atoms/navigation/MenuPanel/MenuPanel.js";
import { MenuList } from "../../../../generic/atoms/navigation/MenuList/MenuList.js";
import { MenuItem } from "../../../../generic/atoms/navigation/MenuItem/MenuItem.js";
import { MenuItemText } from "../../../../generic/atoms/navigation/MenuItemText/MenuItemText.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const navDropdownSlotComponents = {
  root: Box,
  menu: Menu,
  button: MenuButton,
  panel: MenuPanel,
  list: MenuList,
  item: MenuItem,
  emptyText: MenuItemText,
} as const;

export type NavDropdownSlotMap = typeof navDropdownSlotComponents;

export const navDropdownSlotPropsDefaults = {
  root: {
    component: "li" as const,
    sx: { position: "relative", textTransform: "uppercase" },
  },
  button: {
    "aria-haspopup": "menu" as const,
  },
} satisfies SlotPropsOf<NavDropdownSlotMap>;

export const navDropdownStyles = {
  slots: navDropdownSlotComponents,
  slotProps: navDropdownSlotPropsDefaults,
} as const satisfies SlotStyleConfig<NavDropdownSlotMap>;
