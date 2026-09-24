import type { Meta, StoryObj } from "@storybook/react";
import { YouTubeLink } from "./YouTubeLink";

const meta: Meta<typeof YouTubeLink> = {
  title: "Generic/Molecules/Media/YouTubeLink",
  component: YouTubeLink,
};
export default meta;

type Story = StoryObj<typeof YouTubeLink>;

export const AsButton: Story = {
  args: {
    href: "https://youtu.be/O7g1p63Gn64",
  },
};

export const AsAnchor: Story = {
  args: {
    href: "https://youtu.be/O7g1p63Gn64",
    as: "a",
  },
};
