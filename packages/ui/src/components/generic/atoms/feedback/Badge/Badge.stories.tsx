import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";
import { Stack } from "../../layout/Stack/Stack";

const meta: Meta<typeof Badge> = {
  title: "Generic/Atoms/Feedback/Badge",
  component: Badge,
};
export default meta;

type Story = StoryObj<typeof Badge>;

export const Variants: Story = {
  render: () => (
    <Stack direction="row" gap="sm" className="p-6 flex-wrap">
      <Badge>ACTUALIDAD</Badge>
      <Badge variant="outlined">Euro 5</Badge>
      <Badge variant="filled">PRUEBAS</Badge>
    </Stack>
  ),
};
