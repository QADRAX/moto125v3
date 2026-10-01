import type { Meta, StoryObj } from "@storybook/react";
import { Grid } from "./Grid";
import { Box } from "../../../atoms/layout/Box/Box";

const meta: Meta<typeof Grid> = {
  title: "Generic/Molecules/Layout/Grid",
  component: Grid,
};
export default meta;

type Story = StoryObj<typeof Grid>;

export const FixedColumns: Story = {
  render: () => (
    <Grid columns={3} gap="md">
      {["A", "B", "C"].map((label) => (
        <Box key={label} border="default" p="md">
          {label}
        </Box>
      ))}
    </Grid>
  ),
};

export const AutoFill: Story = {
  render: () => (
    <Grid min="md" gap="md">
      {Array.from({ length: 6 }, (_, i) => (
        <Box key={i} border="default" p="md">
          {i + 1}
        </Box>
      ))}
    </Grid>
  ),
};
