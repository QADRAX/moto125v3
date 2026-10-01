import type { Meta, StoryObj } from "@storybook/react";
import { CatalogSortMenu } from "./CatalogSortMenu.js";

const meta: Meta<typeof CatalogSortMenu> = {
  title: "generic/molecules/forms/CatalogSortMenu",
  component: CatalogSortMenu,
};
export default meta;

type Story = StoryObj<typeof CatalogSortMenu>;

export const Default: Story = {
  args: {
    label: "Orden",
    value: "name",
    onChange: () => undefined,
    options: [
      { value: "name", label: "Nombre" },
      { value: "year-desc", label: "Año (reciente)" },
    ],
  },
};
