import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import { Stack } from "../../layout/Stack/Stack";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Button> = {
  title: "Generic/Atoms/Actions/Button",
  component: Button,
  args: {
    variant: "contained",
    size: "medium",
    color: "primary",
    children: "Button",
  },
  argTypes: {
    variant: { control: "select", options: ["contained", "outlined", "text"] },
    size: { control: "select", options: ["small", "medium", "large", "icon"] },
    color: { control: "select", options: ["primary", "inherit", "default"] },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Box sx={{ p: "lg" }}>
      <Stack gap="md">
        <Stack direction="row" gap="sm" wrap>
          <Button variant="contained">Contained</Button>
          <Button variant="outlined">Outlined</Button>
          <Button variant="text">Text</Button>
        </Stack>
        <Stack direction="row" gap="sm" wrap>
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </Stack>
      </Stack>
    </Box>
  ),
};

export const Colors: Story = {
  render: () => (
    <Box sx={{ p: "lg" }}>
      <Stack gap="md">
        <Stack direction="row" gap="sm" wrap>
          <Button variant="contained" color="primary">
            Primary
          </Button>
          <Button variant="contained" color="default">
            Default
          </Button>
          <Button variant="contained" color="inherit">
            Inherit
          </Button>
        </Stack>
        <Stack direction="row" gap="sm" wrap>
          <Button variant="outlined" color="primary">
            Primary
          </Button>
          <Button variant="outlined" color="default">
            Default
          </Button>
          <Button variant="text" color="primary">
            Text primary
          </Button>
        </Stack>
      </Stack>
    </Box>
  ),
};
