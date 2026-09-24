import type { Meta, StoryObj } from "@storybook/react";
import { Heading } from "./Heading";
import { Stack } from "../../layout/Stack/Stack";

const meta: Meta<typeof Heading> = {
  title: "Generic/Atoms/Typography/Heading",
  component: Heading,
};
export default meta;

type Story = StoryObj<typeof Heading>;

export const Levels: Story = {
  render: () => (
    <Stack gap="sm" className="p-6">
      <Heading level={1}>Heading 1 — Roboto Condensed</Heading>
      <Heading level={2}>Heading 2</Heading>
      <Heading level={3} className="uppercase">
        Heading 3 uppercase
      </Heading>
      <Heading level={4}>Heading 4</Heading>
    </Stack>
  ),
};
