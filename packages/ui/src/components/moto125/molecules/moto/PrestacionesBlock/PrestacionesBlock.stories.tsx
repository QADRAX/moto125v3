import type { Meta, StoryObj } from "@storybook/react";
import { esMessages } from "../../../../../messages/es";
import { PrestacionesBlock } from "./PrestacionesBlock";

const meta: Meta<typeof PrestacionesBlock> = {
  title: "Moto125/Molecules/Specs/PrestacionesBlock",
  component: PrestacionesBlock,
};
export default meta;

type Story = StoryObj<typeof PrestacionesBlock>;

export const Default: Story = {
  args: {
    labels: { ...esMessages.prestaciones, noData: esMessages.common.noData },
    prestaciones: {
      acc100kmh: "12,4 s",
      maxSpeed: "103,8 km/h",
      consumo: "3,12 l/100 km",
      autonomia: "259 km",
      pesoTotal: "139,3 kg",
    },
  },
};
