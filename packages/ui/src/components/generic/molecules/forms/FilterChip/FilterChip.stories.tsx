import type { Meta, StoryObj } from "@storybook/react";
import { FilterChip } from "./FilterChip.js";

const meta: Meta<typeof FilterChip> = {
  title: "generic/molecules/forms/FilterChip",
  component: FilterChip,
};
export default meta;

type Story = StoryObj<typeof FilterChip>;

export const Default: Story = {
  args: {
    children: "A1",
    count: 12,
  },
};

export const Selected: Story = {
  args: {
    children: "A1",
    selected: true,
    count: 12,
  },
};

export const AsLink: Story = {
  args: {
    children: "A1",
    href: "/motos?normativa=A1",
    selected: true,
  },
};
