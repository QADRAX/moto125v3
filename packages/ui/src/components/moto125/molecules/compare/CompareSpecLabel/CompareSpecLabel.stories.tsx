import type { Meta, StoryObj } from "@storybook/react";
import { CompareSpecLabel } from "./CompareSpecLabel";

const meta: Meta<typeof CompareSpecLabel> = {
  title: "Moto125/Molecules/Compare/CompareSpecLabel",
  component: CompareSpecLabel,
  args: { icon: "power", children: "Potencia" },
};
export default meta;

export const Default: StoryObj<typeof CompareSpecLabel> = {};
