import type { Meta, StoryObj } from "@storybook/react";
import { CardOverlay } from "./CardOverlay";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof CardOverlay> = {
  title: "Generic/Atoms/Surfaces/CardOverlay",
  component: CardOverlay,
};
export default meta;

type Story = StoryObj<typeof CardOverlay>;

export const Default: Story = {
  render: () => (
    <Box
      sx={{
        position: "relative",
        aspectRatio: "video",
        width: "full",
        maxWidth: "md",
        bg: "placeholder",
      }}
    >
      <CardOverlay gradient="linear-gradient(transparent, rgba(0,0,0,.5))" />
    </Box>
  ),
};
