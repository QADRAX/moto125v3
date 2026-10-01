import type { Meta, StoryObj } from "@storybook/react";
import { CatalogFilterField } from "./CatalogFilterField.js";
import { CatalogFilterToggle } from "../CatalogFilterToggle/CatalogFilterToggle.js";

const meta: Meta<typeof CatalogFilterField> = {
  title: "generic/molecules/forms/CatalogFilterField",
  component: CatalogFilterField,
};
export default meta;

type Story = StoryObj<typeof CatalogFilterField>;

export const Default: Story = {
  args: {
    label: "Disponibilidad",
    children: (
      <CatalogFilterToggle aria-label="Históricas">Históricas</CatalogFilterToggle>
    ),
  },
};
