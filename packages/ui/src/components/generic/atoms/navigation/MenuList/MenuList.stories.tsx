import type { Meta, StoryObj } from "@storybook/react";
import { MenuList } from "./MenuList";
import { MenuItemText } from "../MenuItemText/MenuItemText";

const meta: Meta<typeof MenuList> = {
  title: "Generic/Atoms/Navigation/MenuList",
  component: MenuList,
};
export default meta;

type Story = StoryObj<typeof MenuList>;

export const Default: Story = {
  render: () => (
    <MenuList className="border border-[var(--color-border)] max-w-xs">
      <MenuItemText>Lista de opciones</MenuItemText>
    </MenuList>
  ),
};
