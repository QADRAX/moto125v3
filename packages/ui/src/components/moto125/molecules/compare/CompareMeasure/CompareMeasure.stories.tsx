import type { Meta, StoryObj } from "@storybook/react";
import { CompareMeasure } from "./CompareMeasure";

const meta: Meta<typeof CompareMeasure> = {
  title: "Moto125/Molecules/Compare/CompareMeasure",
  component: CompareMeasure,
  args: {
    icon: "weight",
    title: "Peso en báscula",
    rows: [
      { id: "a", name: "R 125", unit: "kg", value: 144 },
      { id: "b", name: "City 125", unit: "kg", value: 132, best: true },
      { id: "c", name: "e-Go", unit: "kg", fallback: "Sin medir" },
    ],
  },
};
export default meta;

export const Default: StoryObj<typeof CompareMeasure> = {};
