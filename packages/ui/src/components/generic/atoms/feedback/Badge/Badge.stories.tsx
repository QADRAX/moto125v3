import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";
import { Stack } from "../../layout/Stack/Stack";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Badge> = {
  title: "Generic/Atoms/Feedback/Badge",
  component: Badge,
  args: {
    variant: "filled",
    color: "primary",
    children: "BADGE",
  },
  argTypes: {
    variant: { control: "select", options: ["filled", "outlined"] },
    color: {
      control: "select",
      options: ["primary", "default", "success", "danger"],
    },
  },
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Box sx={{ p: "lg" }}>
      <Stack direction="row" gap="sm" wrap>
        <Badge>ACTUALIDAD</Badge>
        <Badge variant="outlined">Euro 5</Badge>
        <Badge variant="filled" color="success">
          OK
        </Badge>
        <Badge variant="filled" color="danger">
          Nuevo
        </Badge>
      </Stack>
    </Box>
  ),
};
