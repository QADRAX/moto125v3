import type { Meta, StoryObj } from "@storybook/react";
import { Overlay } from "./Overlay";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Overlay> = {
  title: "Generic/Atoms/Feedback/Overlay",
  component: Overlay,
  args: {
    open: true,
    variant: "scrim",
  },
  argTypes: {
    variant: { control: "select", options: ["scrim", "backdrop"] },
    open: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Overlay>;

export const Scrim: Story = {
  render: (args) => (
    <Box
      sx={{
        position: "relative",
        aspectRatio: "video",
        width: "full",
        border: "default",
      }}
    >
      <Overlay {...args} />
    </Box>
  ),
};
