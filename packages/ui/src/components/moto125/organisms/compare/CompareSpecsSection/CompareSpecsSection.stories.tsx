import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { CompareSpecsSection } from "./CompareSpecsSection";

const meta: Meta<typeof CompareSpecsSection> = {
  title: "Moto125/Organisms/Compare/CompareSpecsSection",
  component: CompareSpecsSection,
  args: { motos: compareMotos.slice(0, 3) },
};
export default meta;

export const Default: StoryObj<typeof CompareSpecsSection> = {};
