import type { Meta, StoryObj } from "@storybook/react";
import { CardContent } from "./CardContent";
import { Text } from "../../typography/Text/Text";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof CardContent> = {
  title: "Generic/Atoms/Surfaces/CardContent",
  component: CardContent,
};
export default meta;

type Story = StoryObj<typeof CardContent>;

export const Default: Story = {
  render: () => (
    <CardContent sx={{ border: "default" }}>
      <Text>Standard padded content block.</Text>
    </CardContent>
  ),
};

export const Overlay: Story = {
  render: () => (
    <Box
      sx={{
        position: "relative",
        aspectRatio: "video",
        maxWidth: "md",
        width: "full",
        bg: "placeholder",
      }}
    >
      <CardContent overlay>
        <Text>Overlay content anchored to bottom.</Text>
      </CardContent>
    </Box>
  ),
};
