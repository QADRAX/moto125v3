import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./Select.js";

const meta: Meta<typeof Select> = {
  title: "generic/molecules/forms/Select",
  component: Select,
};
export default meta;

type Story = StoryObj<typeof Select>;

export const Single: Story = {
  args: {
    label: "Orden",
    value: "name",
    onChange: () => undefined,
    triggerLayout: "labeled",
    options: [
      { value: "name", label: "Nombre" },
      { value: "year-desc", label: "Año" },
    ],
  },
};

export const MultipleSearchable: Story = {
  args: {
    label: "Marca",
    multiple: true,
    searchable: true,
    fullWidth: true,
    triggerLayout: "full",
    onChange: () => undefined,
    options: [
      { value: "yamaha", label: "Yamaha", meta: 12 },
      { value: "honda", label: "Honda", meta: 8 },
    ],
  },
};
