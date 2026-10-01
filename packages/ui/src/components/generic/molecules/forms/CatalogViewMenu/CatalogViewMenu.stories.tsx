import type { Meta, StoryObj } from "@storybook/react";
import { CatalogViewMenu } from "./CatalogViewMenu.js";

const meta: Meta<typeof CatalogViewMenu> = {
  title: "generic/molecules/forms/CatalogViewMenu",
  component: CatalogViewMenu,
};
export default meta;

type Story = StoryObj<typeof CatalogViewMenu>;

export const Default: Story = {
  args: {
    label: "Vista",
    value: "grid-3",
    onChange: () => undefined,
    options: [
      { value: "grid-3", label: "Cuadrícula 3", icon: "grid-3" },
      { value: "list", label: "Lista", icon: "list" },
    ],
  },
};
