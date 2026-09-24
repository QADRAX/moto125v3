import type { Meta, StoryObj } from "@storybook/react";
import { Image } from "./Image";

const meta: Meta<typeof Image> = {
  title: "Generic/Atoms/Media/Image",
  component: Image,
};
export default meta;

type Story = StoryObj<typeof Image>;

export const Cover: Story = {
  args: {
    src: "https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg",
    alt: "Zontes 125V",
    className: "w-full max-w-md h-48 object-cover",
  },
};
