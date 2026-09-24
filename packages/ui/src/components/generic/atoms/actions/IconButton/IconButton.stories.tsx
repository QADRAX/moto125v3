import type { Meta, StoryObj } from "@storybook/react";
import { IconButton } from "./IconButton";
import { Stack } from "../../layout/Stack/Stack";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof IconButton> = {
  title: "Generic/Atoms/Actions/IconButton",
  component: IconButton,
  args: {
    variant: "standard",
    size: "medium",
    "aria-label": "Action",
    children: "×",
  },
  argTypes: {
    variant: { control: "select", options: ["standard", "ghost", "overlay"] },
    size: {
      control: "select",
      options: ["small", "medium", "large", "comfortable"],
    },
  },
};
export default meta;

type Story = StoryObj<typeof IconButton>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Box sx={{ p: "lg" }}>
      <Stack direction="row" gap="sm" wrap>
        <IconButton aria-label="Standard" variant="standard">
          ×
        </IconButton>
        <IconButton aria-label="Ghost" variant="ghost">
          ×
        </IconButton>
        <IconButton aria-label="Overlay" variant="overlay">
          ×
        </IconButton>
        <IconButton aria-label="Small" size="small">
          ×
        </IconButton>
        <IconButton aria-label="Large" size="large">
          ×
        </IconButton>
      </Stack>
    </Box>
  ),
};
