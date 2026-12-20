import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SegmentedControl } from "./SegmentedControl";

const meta: Meta<typeof SegmentedControl> = {
  title: "Shared/Atoms/Forms/SegmentedControl",
  component: SegmentedControl,
  args: { options: ["Moto", "Scooter"], "aria-label": "Class" },
};
export default meta;

export const Default: StoryObj<typeof SegmentedControl> = {
  render: function Render(args) {
    const [value, setValue] = React.useState("Moto");
    return (
      <SegmentedControl {...args} value={value} onValueChange={setValue} />
    );
  },
};
