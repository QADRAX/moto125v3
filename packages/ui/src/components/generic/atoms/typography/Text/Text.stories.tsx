import type { Meta, StoryObj } from "@storybook/react";
import { Text } from "./Text";
import { Stack } from "../../layout/Stack/Stack";

const meta: Meta<typeof Text> = {
  title: "Generic/Atoms/Typography/Text",
  component: Text,
};
export default meta;

type Story = StoryObj<typeof Text>;

export const Variants: Story = {
  render: () => (
    <Stack gap="sm" className="p-6 max-w-lg">
      <Text variant="body">
        Body (Lato) — texto de párrafo estándar de moto125.
      </Text>
      <Text variant="muted">Muted — meta o texto secundario.</Text>
      <Text variant="caption">Caption — fechas y leyendas.</Text>
    </Stack>
  ),
};
