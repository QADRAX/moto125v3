import type { NavMenuLink } from "../../../../../moto125/nav/navModel.js";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Menu } from "../../../../generic/atoms/navigation/Menu/Menu.js";
import type { MenuButton } from "../../../../generic/atoms/navigation/MenuButton/MenuButton.js";
import type { MenuPanel } from "../../../../generic/atoms/navigation/MenuPanel/MenuPanel.js";
import type { MenuList } from "../../../../generic/atoms/navigation/MenuList/MenuList.js";
import type { MenuItem } from "../../../../generic/atoms/navigation/MenuItem/MenuItem.js";
import type { MenuItemText } from "../../../../generic/atoms/navigation/MenuItemText/MenuItemText.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type NavDropdownSlotMap = {
  root: typeof Box;
  menu: typeof Menu;
  button: typeof MenuButton;
  panel: typeof MenuPanel;
  list: typeof MenuList;
  item: typeof MenuItem;
  emptyText: typeof MenuItemText;
};

/**
 * Props for {@link NavDropdown}: desktop nav flyout built from generic Menu atoms.
 */
export type NavDropdownOwnProps = {
  /** Trigger label (shown uppercase). */
  label: string;
  items: NavMenuLink[];
  className?: string;
};

export type NavDropdownProps = NavDropdownOwnProps &
  CreateSlotsAndSlotProps<NavDropdownSlotMap>;
