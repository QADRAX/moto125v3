import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { CompareHome } from "./CompareHome";

const meta: Meta<typeof CompareHome> = {
  title: "Moto125/Organisms/Compare/CompareHome",
  component: CompareHome,
  args: { showcase: compareMotos, onChoose: () => {} },
};
export default meta;

export const Default: StoryObj<typeof CompareHome> = {};
