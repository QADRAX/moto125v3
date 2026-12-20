import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { CompareFitSection } from "./CompareFitSection";

const meta: Meta<typeof CompareFitSection> = {
  title: "Moto125/Organisms/Compare/CompareFitSection",
  component: CompareFitSection,
  args: { motos: compareMotos.slice(0, 3) },
};
export default meta;

export const Default: StoryObj<typeof CompareFitSection> = {};
