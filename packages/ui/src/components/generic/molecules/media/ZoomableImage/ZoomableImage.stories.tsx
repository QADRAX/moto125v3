import type { Meta, StoryObj } from "@storybook/react";
import { ZoomableImage } from "./ZoomableImage";

const meta: Meta<typeof ZoomableImage> = {
  title: "Generic/Molecules/Media/ZoomableImage",
  component: ZoomableImage,
};
export default meta;

type Story = StoryObj<typeof ZoomableImage>;

export const Default: Story = {
  args: {
    src: "https://moto125storage.blob.core.windows.net/moto125/images/stories/motos/m1247/f100.jpg",
    alt: "Yamaha WR125R",
  },
};
