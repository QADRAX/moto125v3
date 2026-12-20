import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { compareTypes } from "@/utils/compare/catalog";
import { CompareView } from "./CompareView";

const meta: Meta<typeof CompareView> = {
  title: "Moto125/Organisms/Compare/CompareView",
  component: CompareView,
  args: {
    motos: compareMotos.slice(0, 3),
    types: compareTypes(compareMotos),
    showcase: compareMotos,
    loadMotos: () => Promise.resolve(compareMotos),
  },
};
export default meta;

export const Comparison: StoryObj<typeof CompareView> = {};
export const Start: StoryObj<typeof CompareView> = { args: { motos: [] } };
