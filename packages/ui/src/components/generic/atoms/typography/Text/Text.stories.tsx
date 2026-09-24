import type { Meta, StoryObj } from "@storybook/react";
import { Text } from "./Text";
import { Stack } from "../../layout/Stack/Stack";
import { Box } from "../../layout/Box/Box";

const meta: Meta<typeof Text> = {
  title: "Generic/Atoms/Typography/Text",
  component: Text,
  args: {
    variant: "body",
    children: "Body text",
  },
  argTypes: {
    variant: { control: "select", options: ["body", "muted", "caption"] },
  },
};
export default meta;

type Story = StoryObj<typeof Text>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <Box sx={{ p: "lg", maxWidth: "md" }}>
      <Stack gap="sm">
        <Text variant="body">
          Body (Lato) — texto de párrafo estándar de moto125.
        </Text>
        <Text variant="muted">Muted — meta o texto secundario.</Text>
        <Text variant="caption">Caption — fechas y leyendas.</Text>
      </Stack>
    </Box>
  ),
};
