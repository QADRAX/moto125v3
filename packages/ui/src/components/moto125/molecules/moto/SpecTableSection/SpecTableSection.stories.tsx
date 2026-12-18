import type { Meta, StoryObj } from "@storybook/react";
import { SpecTableSection } from "./SpecTableSection";

const meta: Meta<typeof SpecTableSection> = {
  title: "Moto125/Molecules/Moto/SpecTableSection",
  component: SpecTableSection,
  args: {
    title: "Motor",
    noData: "Sin datos",
    rows: [
      { label: "Cilindrada", value: "124,7 cc" },
      { label: "Potencia", value: "15 CV @ 10.000 rpm" },
      { label: "Refrigeración", value: "Líquida" },
      { label: "Encendido" },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof SpecTableSection>;

export const Default: Story = {};
