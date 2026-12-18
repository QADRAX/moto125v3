import type { Meta, StoryObj } from "@storybook/react";
import { SearchRowSkeleton } from "./SearchRowSkeleton";

const meta: Meta<typeof SearchRowSkeleton> = {
  title: "Moto125/Molecules/Search/SearchRowSkeleton",
  component: SearchRowSkeleton,
};
export default meta;

type Story = StoryObj<typeof SearchRowSkeleton>;

export const Default: Story = {
  args: { count: 3 },
};
