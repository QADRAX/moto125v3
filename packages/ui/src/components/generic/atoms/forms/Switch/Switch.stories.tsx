import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Switch } from "./Switch";
import { Stack } from "../../layout/Stack/Stack";
import { Text } from "../../typography/Text/Text";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Switch> = {
  title: "Generic/Atoms/Forms/Switch",
  component: Switch,
  args: {
    size: "medium",
    "aria-label": "Demo switch",
  },
  argTypes: {
    size: { control: "select", options: ["small", "medium"] },
  },
};
export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  render: function Render(args) {
    const [on, setOn] = useState(false);
    return (
      <Box sx={{ p: "lg" }}>
        <Stack direction="row" gap="sm" align="center">
          <Switch {...args} checked={on} onChange={setOn} />
          <Text variant="caption">{on ? "On" : "Off"}</Text>
        </Stack>
      </Box>
    );
  },
};
