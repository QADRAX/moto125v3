import type { Meta, StoryObj } from "@storybook/react";
import { FilterSearchField } from "./FilterSearchField.js";

const meta: Meta<typeof FilterSearchField> = {
  title: "generic/molecules/forms/FilterSearchField",
  component: FilterSearchField,
};
export default meta;

type Story = StoryObj<typeof FilterSearchField>;

export const Default: Story = {
  args: {
    value: "",
    onChange: () => undefined,
    placeholder: "Filtrar…",
    chips: [
      { key: "honda", label: "Honda", onRemove: () => undefined },
    ],
  },
};
