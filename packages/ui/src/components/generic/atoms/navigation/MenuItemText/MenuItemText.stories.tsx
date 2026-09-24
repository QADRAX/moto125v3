import type { Meta, StoryObj } from "@storybook/react";
import { MenuItemText } from "./MenuItemText";

const meta: Meta<typeof MenuItemText> = {
  title: "Generic/Atoms/Navigation/MenuItemText",
  component: MenuItemText,
};
export default meta;

type Story = StoryObj<typeof MenuItemText>;

export const Default: Story = {
  args: {
    children: "Texto informativo en el menú",
  },
};
