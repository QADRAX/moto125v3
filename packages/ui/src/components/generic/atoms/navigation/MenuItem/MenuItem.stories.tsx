import type { Meta, StoryObj } from "@storybook/react";
import { MenuItem } from "./MenuItem";

const meta: Meta<typeof MenuItem> = {
  title: "Generic/Atoms/Navigation/MenuItem",
  component: MenuItem,
};
export default meta;

type Story = StoryObj<typeof MenuItem>;

export const Default: Story = {
  args: {
    href: "/marcas/honda",
    children: "Honda",
  },
};
