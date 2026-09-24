import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Switch } from "./Switch";
import { Stack } from "../../layout/Stack/Stack";
import { Text } from "../../typography/Text/Text";

const meta: Meta<typeof Switch> = {
  title: "Generic/Atoms/Forms/Switch",
  component: Switch,
};
export default meta;

type Story = StoryObj<typeof Switch>;

export const Default: Story = {
  render: function Render() {
    const [on, setOn] = useState(false);
    return (
      <Stack direction="row" gap="sm" className="p-6 items-center">
        <Switch checked={on} onChange={setOn} aria-label="Demo switch" />
        <Text variant="caption">{on ? "On" : "Off"}</Text>
      </Stack>
    );
  },
};
