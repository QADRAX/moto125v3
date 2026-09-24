import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Menu } from "./Menu";
import { MenuButton } from "../MenuButton/MenuButton";
import { MenuPanel } from "../MenuPanel/MenuPanel";
import { MenuList } from "../MenuList/MenuList";
import { MenuItem } from "../MenuItem/MenuItem";
import { MenuItemText } from "../MenuItemText/MenuItemText";

const meta: Meta<typeof Menu> = {
  title: "Generic/Atoms/Navigation/Menu",
  component: Menu,
};
export default meta;

type Story = StoryObj<typeof Menu>;

function DropdownExample() {
  const [open, setOpen] = React.useState(false);
  return (
    <Menu className="p-6">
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
    </Menu>
  );
}

export const Dropdown: Story = {
  render: () => <DropdownExample />,
};

export const Default: Story = {
  render: () => (
    <Menu className="inline-block p-6 border border-dashed border-[var(--color-border)]">
      Menu anchor wrapper
    </Menu>
  ),
};
