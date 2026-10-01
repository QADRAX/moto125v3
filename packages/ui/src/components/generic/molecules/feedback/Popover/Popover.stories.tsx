import type { Meta, StoryObj } from "@storybook/react";
import { Popover } from "./Popover.js";
import { Text } from "../../../atoms/typography/Text/Text.js";

const meta: Meta<typeof Popover> = {
  title: "generic/molecules/feedback/Popover",
  component: Popover,
};
export default meta;

type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  args: {
    "aria-label": "Info",
    slotProps: { trigger: { "aria-label": "Open info" } },
    children: (
      <Text component="p" variant="caption" p="md" mb="none">
        Floating content
      </Text>
    ),
  },
};
