import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { CompareStage } from "./CompareStage";

const meta: Meta<typeof CompareStage> = {
  title: "Moto125/Organisms/Compare/CompareStage",
  component: CompareStage,
  args: { motos: compareMotos.slice(0, 3), onAdd: () => {} },
};
export default meta;

export const Three: StoryObj<typeof CompareStage> = {};
export const Full: StoryObj<typeof CompareStage> = {
  args: { motos: compareMotos },
};
