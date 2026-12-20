import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { compareTypes } from "@/utils/compare/catalog";
import { CompareTypeGroups } from "./CompareTypeGroups";

const meta: Meta<typeof CompareTypeGroups> = {
  title: "Moto125/Molecules/Compare/CompareTypeGroups",
  component: CompareTypeGroups,
  args: { types: compareTypes(compareMotos), onSelect: () => {} },
};
export default meta;

export const Default: StoryObj<typeof CompareTypeGroups> = {};
