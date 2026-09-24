import type { Meta, StoryObj } from "@storybook/react";
import { IconButton } from "./IconButton";
import { Stack } from "../../layout/Stack/Stack";

const meta: Meta<typeof IconButton> = {
  title: "Generic/Atoms/Actions/IconButton",
  component: IconButton,
};
export default meta;

type Story = StoryObj<typeof IconButton>;

export const Variants: Story = {
  render: () => (
    <Stack direction="row" gap="sm" className="p-6 flex-wrap">
      <IconButton aria-label="Standard" variant="standard">
        ×
      </IconButton>
      <IconButton aria-label="Outlined" variant="outlined">
        ×
      </IconButton>
      <IconButton aria-label="Small" size="small">
        ×
      </IconButton>
      <IconButton aria-label="Large" size="large">
        ×
      </IconButton>
    </Stack>
  ),
};
