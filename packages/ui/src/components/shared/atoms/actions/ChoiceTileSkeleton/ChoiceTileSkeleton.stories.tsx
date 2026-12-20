import type { Meta, StoryObj } from "@storybook/react";
import { ScrollRail } from "../../layout/ScrollRail/ScrollRail";
import { ChoiceTileSkeleton } from "./ChoiceTileSkeleton";

const meta: Meta<typeof ChoiceTileSkeleton> = {
  title: "Shared/Atoms/Actions/ChoiceTileSkeleton",
  component: ChoiceTileSkeleton,
  args: { variant: "drawing" },
  render: (args) => (
    <ScrollRail aria-label="Loading">
      <ChoiceTileSkeleton {...args} />
    </ScrollRail>
  ),
};
export default meta;

export const Drawing: StoryObj<typeof ChoiceTileSkeleton> = {};
export const Logo: StoryObj<typeof ChoiceTileSkeleton> = {
  args: { variant: "logo" },
};
