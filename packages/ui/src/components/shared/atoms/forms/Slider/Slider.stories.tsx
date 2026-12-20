import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Slider } from "./Slider";

const meta: Meta<typeof Slider> = {
  title: "Shared/Atoms/Forms/Slider",
  component: Slider,
  args: { min: 150, max: 200, "aria-label": "Height" },
};
export default meta;

export const Default: StoryObj<typeof Slider> = {
  render: function Render(args) {
    const [value, setValue] = React.useState(170);
    return <Slider {...args} value={value} onValueChange={setValue} />;
  },
};
