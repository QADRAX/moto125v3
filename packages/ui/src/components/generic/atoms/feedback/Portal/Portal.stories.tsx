import type { Meta, StoryObj } from "@storybook/react";
import { Portal } from "./Portal";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Portal> = {
  title: "Generic/Atoms/Feedback/Portal",
  component: Portal,
};
export default meta;

type Story = StoryObj<typeof Portal>;

export const Default: Story = {
  render: () => (
    <Portal>
      <Box
        sx={{
          bg: "primary",
          color: "white",
          px: "md",
          py: "sm",
          rounded: "md",
          shadow: "md",
        }}
      >
        Rendered via portal on document.body
      </Box>
    </Portal>
  ),
};
