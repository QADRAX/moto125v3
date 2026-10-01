import type { Meta, StoryObj } from "@storybook/react";
import { CatalogFilterBar } from "./CatalogFilterBar.js";

const meta: Meta<typeof CatalogFilterBar> = {
  title: "generic/molecules/forms/CatalogFilterBar",
  component: CatalogFilterBar,
};
export default meta;

type Story = StoryObj<typeof CatalogFilterBar>;

export const Interactive: Story = {
  args: {
    searchPlaceholder: "Buscar motos",
    submitLabel: "Buscar",
    onSearchSubmit: () => undefined,
    activeToggle: {
      checked: false,
      label: "Solo activas",
      onChange: () => undefined,
    },
  },
};
