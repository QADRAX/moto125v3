import type { Meta, StoryObj } from "@storybook/react";
import { MeterBar } from "./MeterBar";

const meta: Meta<typeof MeterBar> = {
  title: "Shared/Atoms/Data/MeterBar",
  component: MeterBar,
  args: { value: 72 },
};
export default meta;

export const Default: StoryObj<typeof MeterBar> = {};
export const Highlighted: StoryObj<typeof MeterBar> = {
  args: { highlight: true },
};
