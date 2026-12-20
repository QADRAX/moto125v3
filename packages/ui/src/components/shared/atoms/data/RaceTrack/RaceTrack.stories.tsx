import type { Meta, StoryObj } from "@storybook/react";
import { RaceTrack } from "./RaceTrack";

const meta: Meta<typeof RaceTrack> = {
  title: "Shared/Atoms/Data/RaceTrack",
  component: RaceTrack,
  args: {
    position: 0.8,
    runner: {
      src: "https://placehold.co/1024x1024/transparent/111111/png?text=Moto",
      crop: [0, 256, 1024, 512],
      sourceSize: [1024, 1024],
    },
  },
  argTypes: {
    position: { control: { type: "range", min: 0, max: 1, step: 0.01 } },
  },
};
export default meta;

export const Running: StoryObj<typeof RaceTrack> = {};
export const Winner: StoryObj<typeof RaceTrack> = {
  args: { position: 1, highlight: true },
};
