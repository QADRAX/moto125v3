import type { Meta, StoryObj } from "@storybook/react";
import { ActiveFilterChips } from "./ActiveFilterChips.js";

const meta: Meta<typeof ActiveFilterChips> = {
  title: "generic/molecules/forms/ActiveFilterChips",
  component: ActiveFilterChips,
};
export default meta;

type Story = StoryObj<typeof ActiveFilterChips>;

export const Default: Story = {
  args: {
    items: [
      { key: "marca", label: "Honda", onRemove: () => undefined },
      { key: "tipo", label: "Scooter", onRemove: () => undefined },
    ],
    clearLabel: "Quitar filtros",
    onClear: () => undefined,
  },
};
