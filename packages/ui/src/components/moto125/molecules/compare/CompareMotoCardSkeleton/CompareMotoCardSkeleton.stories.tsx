import type { Meta, StoryObj } from "@storybook/react";
import { CompareMotoCardSkeleton } from "./CompareMotoCardSkeleton";

const meta: Meta<typeof CompareMotoCardSkeleton> = {
  title: "Moto125/Molecules/Compare/CompareMotoCardSkeleton",
  component: CompareMotoCardSkeleton,
  args: { count: 2 },
};
export default meta;

export const Default: StoryObj<typeof CompareMotoCardSkeleton> = {};
