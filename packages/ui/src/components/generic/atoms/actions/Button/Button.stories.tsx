import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";
import { Stack } from "../../layout/Stack/Stack";

const meta: Meta<typeof Button> = {
  title: "Generic/Atoms/Actions/Button",
  component: Button,
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Variants: Story = {
  render: () => (
    <Stack gap="md" className="p-6">
      <Stack direction="row" gap="sm" className="flex-wrap">
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="text">Text</Button>
      </Stack>
      <Stack direction="row" gap="sm" className="flex-wrap">
        <Button size="small">Small</Button>
        <Button size="medium">Medium</Button>
        <Button size="large">Large</Button>
      </Stack>
    </Stack>
  ),
};
