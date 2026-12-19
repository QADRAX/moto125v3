import type { Meta, StoryObj } from "@storybook/react";
import { ViewToggle } from "./ViewToggle";

const meta: Meta<typeof ViewToggle> = {
  title: "Moto125/Molecules/Catalog/ViewToggle",
  component: ViewToggle,
  args: {
    value: "grid",
    labels: {
      grid: "Cuadrícula",
      list: "Lista",
      showGrid: "Ver en cuadrícula",
      showList: "Ver en lista",
    },
    onChange: () => {},
  },
};
export default meta;

type Story = StoryObj<typeof ViewToggle>;

export const FromGrid: Story = {};
export const FromList: Story = { args: { value: "list" } };
