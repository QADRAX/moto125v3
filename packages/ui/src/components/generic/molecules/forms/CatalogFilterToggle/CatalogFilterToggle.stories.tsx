import type { Meta, StoryObj } from "@storybook/react";
import { CatalogFilterToggle } from "./CatalogFilterToggle.js";

const meta: Meta<typeof CatalogFilterToggle> = {
  title: "generic/molecules/forms/CatalogFilterToggle",
  component: CatalogFilterToggle,
};
export default meta;

type Story = StoryObj<typeof CatalogFilterToggle>;

export const Default: Story = {
  args: {
    children: "Históricas",
    "aria-label": "Incluir históricas",
    active: false,
  },
};

export const Active: Story = {
  args: {
    children: "Históricas",
    "aria-label": "Incluir históricas",
    active: true,
  },
};
