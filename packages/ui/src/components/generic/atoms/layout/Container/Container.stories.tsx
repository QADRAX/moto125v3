import type { Meta, StoryObj } from "@storybook/react";
import { Container } from "./Container";
import { Text } from "../../typography/Text/Text";

const meta: Meta<typeof Container> = {
  title: "Generic/Atoms/Layout/Container",
  component: Container,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof Container>;

export const ContentWidth: Story = {
  render: () => (
    <div className="bg-[var(--color-border)] min-h-[40vh]">
      <Container className="bg-[var(--color-surface)] border border-dashed border-[var(--color-primary)]">
        <Text>
          Contenido a <code>max-w-5xl</code> (como la web real). El fondo gris
          muestra el margen lateral.
        </Text>
      </Container>
    </div>
  ),
};
