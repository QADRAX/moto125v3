import type { Meta, StoryObj } from "@storybook/react";
import { CatalogFilterClear } from "./CatalogFilterClear.js";

const meta: Meta<typeof CatalogFilterClear> = {
  title: "generic/molecules/forms/CatalogFilterClear",
  component: CatalogFilterClear,
};
export default meta;

type Story = StoryObj<typeof CatalogFilterClear>;

export const Default: Story = {
  args: { children: "Quitar filtros" },
};
