import type { Meta, StoryObj } from "@storybook/react";
import { Silhouette } from "./Silhouette";

const meta: Meta<typeof Silhouette> = {
  title: "Shared/Atoms/Media/Silhouette",
  component: Silhouette,
  args: {
    src: "https://placehold.co/1024x1024/transparent/111111/png?text=Type",
    crop: [0, 256, 1024, 512],
    sourceSize: [1024, 1024],
    size: "md",
  },
};
export default meta;

export const Original: StoryObj<typeof Silhouette> = {};
export const Accent: StoryObj<typeof Silhouette> = {
  args: { tint: "primary" },
};
