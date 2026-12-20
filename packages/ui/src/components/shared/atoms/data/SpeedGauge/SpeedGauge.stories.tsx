import type { Meta, StoryObj } from "@storybook/react";
import { SpeedGauge } from "./SpeedGauge";

const meta: Meta<typeof SpeedGauge> = {
  title: "Shared/Atoms/Data/SpeedGauge",
  component: SpeedGauge,
  args: { value: 86, max: 120, unit: "km/h", "aria-label": "86 km/h" },
  argTypes: { value: { control: { type: "range", min: 0, max: 120 } } },
};
export default meta;

export const Default: StoryObj<typeof SpeedGauge> = {};
export const Leader: StoryObj<typeof SpeedGauge> = {
  args: { highlight: true },
};
