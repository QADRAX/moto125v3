import type * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Stack } from "./Stack";
import { Box } from "../Box/Box";

const meta: Meta<typeof Stack> = {
  title: "Generic/Atoms/Layout/Stack",
  component: Stack,
  args: {
    direction: "column",
    gap: "md",
  },
  argTypes: {
    direction: { control: "select", options: ["column", "row"] },
    gap: { control: "select", options: ["none", "sm", "md", "lg"] },
    wrap: { control: "boolean" },
  },
};
export default meta;

type Story = StoryObj<typeof Stack>;

const swatch = (label: string, sx: React.ComponentProps<typeof Box>["sx"]) => (
  <Box sx={sx}>{label}</Box>
);

export const Column: Story = {
  render: () => (
    <Box sx={{ p: "lg", maxWidth: "card" }}>
      <Stack gap="md">
        {swatch("A", { bg: "primary", color: "white", p: "sm" })}
        {swatch("B", { bg: "surface2", p: "sm" })}
        {swatch("C", { bg: "surface2", p: "sm" })}
      </Stack>
    </Box>
  ),
};

export const Row: Story = {
  render: () => (
    <Box sx={{ p: "lg" }}>
      <Stack direction="row" gap="md">
        {swatch("A", { bg: "primary", color: "white", p: "sm" })}
        {swatch("B", { bg: "surface2", p: "sm" })}
        {swatch("C", { bg: "surface2", p: "sm" })}
      </Stack>
    </Box>
  ),
};
