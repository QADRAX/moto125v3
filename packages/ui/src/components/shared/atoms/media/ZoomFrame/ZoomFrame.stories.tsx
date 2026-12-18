import type { Meta, StoryObj } from "@storybook/react";
import { ZoomFrame } from "./ZoomFrame";

const meta: Meta<typeof ZoomFrame> = {
  title: "Shared/Atoms/Media/ZoomFrame",
  component: ZoomFrame,
  args: {
    src: "https://picsum.photos/id/1071/800/500",
    alt: "Moto",
    frameStyle: { maxWidth: "100%" },
    imageStyle: { opacity: 1, transition: "none" },
    skeletonStyle: { opacity: 0, transition: "none" },
    onActivate: () => {},
  },
};
export default meta;

type Story = StoryObj<typeof ZoomFrame>;

export const Default: Story = {};

/** Skeleton visible, image hidden (before decode). */
export const Loading: Story = {
  args: {
    imageStyle: { opacity: 0, transition: "none" },
    skeletonStyle: { opacity: 1, transition: "none" },
  },
};
