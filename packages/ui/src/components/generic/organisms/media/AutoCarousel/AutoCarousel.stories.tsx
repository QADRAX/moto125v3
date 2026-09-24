import type { Meta, StoryObj } from "@storybook/react";
import { AutoCarousel } from "./AutoCarousel";
import { Box } from "../../../atoms/layout/Box/Box";
import { Text } from "../../../atoms/typography/Text/Text";

const meta: Meta<typeof AutoCarousel> = {
  title: "Generic/Organisms/Media/AutoCarousel",
  component: AutoCarousel,
};
export default meta;

type Story = StoryObj<typeof AutoCarousel>;

export const Default: Story = {
  args: {
    intervalMs: 4000,
    snap: true,
    pauseOnTouchDrag: true,
  },
  render: (args) => (
    <AutoCarousel {...args}>
      {Array.from({ length: 8 }).map((_, i) => (
        <Box
          key={i}
          className="h-40 border border-[var(--color-border)] bg-[var(--color-surface)] flex items-center justify-center"
        >
          <Text className="m-0 font-heading uppercase">Card {i + 1}</Text>
        </Box>
      ))}
    </AutoCarousel>
  ),
};
