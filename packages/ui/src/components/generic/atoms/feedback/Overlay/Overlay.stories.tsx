import type { Meta, StoryObj } from "@storybook/react";
import { Overlay } from "./Overlay";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Overlay> = {
  title: "Generic/Atoms/Feedback/Overlay",
  component: Overlay,
};
export default meta;

type Story = StoryObj<typeof Overlay>;

export const Scrim: Story = {
  render: () => (
    <Box className="relative h-48 border border-[var(--color-border)]">
      <Overlay open variant="scrim" />
    </Box>
  ),
};
