import type { Meta, StoryObj } from "@storybook/react";
import { Container } from "./Container";
import { Text } from "../../typography/Text/Text";
import { Box } from "../Box/Box";

const meta: Meta<typeof Container> = {
  title: "Generic/Atoms/Layout/Container",
  component: Container,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof Container>;

export const ContentWidth: Story = {
  render: () => (
    <Box sx={{ bg: "surface2", py: "lg", minHeight: "screen" }}>
      <Container sx={{ bg: "surface", border: "default", p: "md" }}>
        <Text>
          Contenido a ancho de página (como la web real). El fondo muestra el
          margen lateral.
        </Text>
      </Container>
    </Box>
  ),
};
