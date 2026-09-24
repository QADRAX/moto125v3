import type { Meta, StoryObj } from "@storybook/react";
import { YouTubeEmbed } from "./YouTubeEmbed";

const meta: Meta<typeof YouTubeEmbed> = {
  title: "Generic/Molecules/Media/YouTubeEmbed",
  component: YouTubeEmbed,
};
export default meta;

type Story = StoryObj<typeof YouTubeEmbed>;

export const Default: Story = {
  args: {
    src: "https://youtu.be/O7g1p63Gn64",
    title: "Yamaha WR125R",
    privacyEnhanced: true,
  },
};
