import type { Meta, StoryObj } from "@storybook/react";
import { Image } from "./Image";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Image> = {
  title: "Generic/Atoms/Media/Image",
  component: Image,
  args: {
    src: "https://moto125storage.blob.core.windows.net/strapi/assets/f024_65a1d1c947.jpg",
    alt: "Zontes 125V",
    fit: "cover",
    aspectRatio: "video",
    fullWidth: true,
  },
  argTypes: {
    fit: { control: "select", options: ["cover", "contain", "fill", "none"] },
    aspectRatio: { control: "select", options: ["video", "photo", "square", "auto"] },
    fullWidth: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Image>;

export const Cover: Story = {
  render: (args) => (
    <Box sx={{ maxWidth: "md", width: "full" }}>
      <Image {...args} />
    </Box>
  ),
};
