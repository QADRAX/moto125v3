import type { Meta, StoryObj } from "@storybook/react";
import { esMessages } from "../../../../../messages/es";
import { FortalezasDebilidadesBlock } from "./FortalezasDebilidadesBlock";

const meta: Meta<typeof FortalezasDebilidadesBlock> = {
  title: "Moto125/Molecules/Specs/FortalezasDebilidadesBlock",
  component: FortalezasDebilidadesBlock,
};
export default meta;

type Story = StoryObj<typeof FortalezasDebilidadesBlock>;

export const Default: Story = {
  args: {
    labels: esMessages.fortalezas,
    fortalezas: [
      { id: 1, value: "Motor elástico con buen empuje" },
      { id: 2, value: "Suspensiones bien taradas" },
    ],
    debilidades: [
      { id: 1, value: "Asiento alto para pilotos bajos" },
      { id: 2, value: "Velocidad máxima limitada en carretera" },
    ],
  },
};
