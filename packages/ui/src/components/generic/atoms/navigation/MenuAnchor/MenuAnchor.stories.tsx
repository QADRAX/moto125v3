import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { MenuAnchor } from "./MenuAnchor.js";
import { MenuButton } from "../MenuButton/MenuButton.js";
import { MenuPanel } from "../MenuPanel/MenuPanel.js";
import { MenuList } from "../MenuList/MenuList.js";
import { MenuItem } from "../MenuItem/MenuItem.js";
import { MenuItemText } from "../MenuItemText/MenuItemText.js";

const meta: Meta<typeof MenuAnchor> = {
  title: "generic/atoms/navigation/MenuAnchor",
  component: MenuAnchor,
};
export default meta;

type Story = StoryObj<typeof MenuAnchor>;

function DropdownExample() {
  const [open, setOpen] = React.useState(false);
  return (
    <MenuAnchor sx={{ p: "lg" }}>
      <MenuButton type="button" onClick={() => setOpen((v) => !v)}>
        Marcas {open ? "▴" : "▾"}
      </MenuButton>
      <MenuPanel open={open}>
        <MenuList>
          <MenuItem href="/marcas/honda">Honda</MenuItem>
          <MenuItem href="/marcas/yamaha">Yamaha</MenuItem>
          <MenuItemText>Próximamente más marcas</MenuItemText>
        </MenuList>
      </MenuPanel>
    </MenuAnchor>
  );
}

export const Dropdown: Story = {
  render: () => <DropdownExample />,
};

export const Default: Story = {
  render: () => (
    <MenuAnchor sx={{ display: "inlineBlock", p: "lg", border: "default" }}>
      Menu anchor wrapper
    </MenuAnchor>
  ),
};
