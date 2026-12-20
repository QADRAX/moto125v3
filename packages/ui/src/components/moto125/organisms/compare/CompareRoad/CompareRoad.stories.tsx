import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { CompareRoad } from "./CompareRoad";

const meta: Meta<typeof CompareRoad> = {
  title: "Moto125/Organisms/Compare/CompareRoad",
  component: CompareRoad,
  args: { motos: compareMotos.slice(0, 3) },
};
export default meta;

export const Default: StoryObj<typeof CompareRoad> = {};
