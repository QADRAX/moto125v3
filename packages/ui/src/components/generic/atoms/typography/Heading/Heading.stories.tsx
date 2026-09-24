import type { Meta, StoryObj } from "@storybook/react";
import { Heading } from "./Heading";
import { Stack } from "../../layout/Stack/Stack";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Heading> = {
  title: "Generic/Atoms/Typography/Heading",
  component: Heading,
  args: {
    level: 2,
    children: "Heading",
  },
  argTypes: {
    level: { control: "select", options: [1, 2, 3, 4, 5, 6] },
  },
};
export default meta;

type Story = StoryObj<typeof Heading>;

export const Default: Story = {};

export const Levels: Story = {
  render: () => (
    <Box sx={{ p: "lg" }}>
      <Stack gap="sm">
        <Heading level={1}>Heading 1 — Roboto Condensed</Heading>
        <Heading level={2}>Heading 2</Heading>
        <Heading level={3} sx={{ textTransform: "uppercase" }}>
          Heading 3 uppercase
        </Heading>
        <Heading level={4}>Heading 4</Heading>
      </Stack>
    </Box>
  ),
};
