import type { Meta, StoryObj } from "@storybook/react";
import { Stack } from "./Stack";
import { Box } from "../Box/Box";

const meta: Meta<typeof Stack> = {
  title: "Generic/Atoms/Layout/Stack",
  component: Stack,
};
export default meta;

type Story = StoryObj<typeof Stack>;

export const Column: Story = {
  render: () => (
    <Stack gap="md" className="p-6 max-w-sm">
      <Box className="bg-[var(--color-primary)] text-white p-3">A</Box>
      <Box className="bg-[var(--color-surface-2)] p-3">B</Box>
      <Box className="bg-[var(--color-surface-2)] p-3">C</Box>
    </Stack>
  ),
};

export const Row: Story = {
  render: () => (
    <Stack direction="row" gap="md" className="p-6">
      <Box className="bg-[var(--color-primary)] text-white p-3">A</Box>
      <Box className="bg-[var(--color-surface-2)] p-3">B</Box>
      <Box className="bg-[var(--color-surface-2)] p-3">C</Box>
    </Stack>
  ),
};
