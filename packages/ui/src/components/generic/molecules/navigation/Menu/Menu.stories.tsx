import type { Meta, StoryObj } from "@storybook/react";
import { MenuOption } from "../../../atoms/navigation/MenuOption/MenuOption.js";
import { Menu } from "./Menu.js";

const meta: Meta<typeof Menu> = {
  title: "generic/molecules/navigation/Menu",
  component: Menu,
};
export default meta;

type Story = StoryObj<typeof Menu>;

export const Default: Story = {
  args: {
    "aria-label": "Actions",
    triggerLabel: "Open menu",
    children: (
      <>
        <MenuOption>Edit</MenuOption>
        <MenuOption>Delete</MenuOption>
      </>
    ),
  },
};
