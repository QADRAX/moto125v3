import type { Meta, StoryObj } from "@storybook/react";
import { motoDetailFull } from "@moto125/ui-fixtures/loaders";
import { MotoKeyFacts } from "./MotoKeyFacts";

const meta: Meta<typeof MotoKeyFacts> = {
  title: "Moto125/Molecules/Moto/MotoKeyFacts",
  component: MotoKeyFacts,
};
export default meta;

export const FromMirror: StoryObj<typeof MotoKeyFacts> = {
  args: {
    ficha: motoDetailFull.fichaTecnica,
    labels: {
      power: "Potencia",
      weight: "Peso",
      seat: "Altura del asiento",
      tank: "Depósito",
      battery: "Batería",
    },
  },
};
