import type { Meta, StoryObj } from "@storybook/react";
import { Anchor } from "./Anchor";

const meta: Meta<typeof Anchor> = {
  title: "Generic/Atoms/Actions/Anchor",
  component: Anchor,
  args: {
    href: "/articulos",
    children: "Ver artículos",
    variant: "default",
    underline: "hover",
  },
  argTypes: {
    variant: { control: "select", options: ["default", "inherit"] },
    underline: { control: "select", options: ["none", "always", "hover"] },
  },
};
export default meta;

type Story = StoryObj<typeof Anchor>;

export const Default: Story = {};
