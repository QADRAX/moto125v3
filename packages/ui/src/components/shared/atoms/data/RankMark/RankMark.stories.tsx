import type { Meta, StoryObj } from "@storybook/react";
import { RankMark } from "./RankMark";

const meta: Meta<typeof RankMark> = {
  title: "Shared/Atoms/Data/RankMark",
  component: RankMark,
  args: { position: 4 },
};
export default meta;

export const Default: StoryObj<typeof RankMark> = {};
export const Gold: StoryObj<typeof RankMark> = { args: { position: 1 } };
export const Silver: StoryObj<typeof RankMark> = { args: { position: 2 } };
export const Bronze: StoryObj<typeof RankMark> = { args: { position: 3 } };
