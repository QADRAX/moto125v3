import type { Meta, StoryObj } from "@storybook/react";
import { CardContent } from "./CardContent";
import { Text } from "../../typography/Text/Text";

const meta: Meta<typeof CardContent> = {
  title: "Generic/Atoms/Surfaces/CardContent",
  component: CardContent,
};
export default meta;

type Story = StoryObj<typeof CardContent>;

export const Default: Story = {
  render: () => (
    <CardContent className="border border-[var(--color-border)]">
      <Text>Standard padded content block.</Text>
    </CardContent>
  ),
};

export const Overlay: Story = {
  render: () => (
    <CardContent overlay className="relative h-32 bg-[var(--color-subtle)]">
      <Text>Overlay content anchored to bottom.</Text>
    </CardContent>
  ),
};
