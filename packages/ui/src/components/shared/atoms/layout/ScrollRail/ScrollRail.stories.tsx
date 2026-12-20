import type { Meta, StoryObj } from "@storybook/react";
import { ChoiceTile } from "../../actions/ChoiceTile/ChoiceTile";
import { ScrollRail } from "./ScrollRail";

const meta: Meta<typeof ScrollRail> = {
  title: "Shared/Atoms/Layout/ScrollRail",
  component: ScrollRail,
  args: {
    "aria-label": "Type",
    children: Array.from({ length: 16 }, (_, i) => (
      <ChoiceTile key={i}>{`Type ${i + 1}`}</ChoiceTile>
    )),
  },
};
export default meta;

export const Default: StoryObj<typeof ScrollRail> = {};
