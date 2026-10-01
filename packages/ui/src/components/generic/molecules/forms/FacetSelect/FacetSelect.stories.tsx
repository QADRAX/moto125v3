import type { Meta, StoryObj } from "@storybook/react";
import { FacetSelect } from "./FacetSelect.js";

const meta: Meta<typeof FacetSelect> = {
  title: "generic/molecules/forms/FacetSelect",
  component: FacetSelect,
};
export default meta;

type Story = StoryObj<typeof FacetSelect>;

export const Default: Story = {
  args: {
    label: "Tipo",
    name: "type",
    allLabel: "Todas",
    options: [
      { value: "scooter", label: "Scooter", count: 12 },
      { value: "naked", label: "Naked", count: 0 },
    ],
  },
};
