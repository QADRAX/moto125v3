import type { Meta, StoryObj } from "@storybook/react";
import { CardMedia } from "./CardMedia";
import { Image } from "../../media/Image/Image";

const meta: Meta<typeof CardMedia> = {
  title: "Generic/Atoms/Surfaces/CardMedia",
  component: CardMedia,
};
export default meta;

type Story = StoryObj<typeof CardMedia>;

export const Default: Story = {
  render: () => (
    <CardMedia className="max-w-md">
      <Image
        src="https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg"
        alt="Preview"
        fullWidth
        className="h-40 object-cover"
      />
    </CardMedia>
  ),
};
