import type { Meta, StoryObj } from "@storybook/react";
import { compareMotos } from "@moto125/ui-fixtures/compareMotos";
import { CompareTypeMark } from "./CompareTypeMark";

const meta: Meta<typeof CompareTypeMark> = {
  title: "Moto125/Molecules/Compare/CompareTypeMark",
  component: CompareTypeMark,
  args: {
    type: compareMotos[0]!.type,
  },
};
export default meta;

export const Default: StoryObj<typeof CompareTypeMark> = {};
