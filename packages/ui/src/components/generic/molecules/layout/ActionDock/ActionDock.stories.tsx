"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { ActionDock } from "./ActionDock";
import { Box } from "../../../atoms/layout/Box/Box";
import { Container } from "../../../atoms/layout/Container/Container";
import { Text } from "../../../atoms/typography/Text/Text";

const meta: Meta<typeof ActionDock> = {
  title: "Generic/Molecules/Layout/ActionDock",
  component: ActionDock,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof ActionDock>;

export const Default: Story = {
  render: () => (
    <Box>
      <Container variant="main" style={{ minHeight: "140vh" }} p="md">
        <p>Scroll — action dock sticks at the bottom with shell width.</p>
      </Container>
      <ActionDock
        leading={
          <Text variant="dockAction" mb="none">
            Leading
          </Text>
        }
        trailing={
          <Text variant="dockAction" mb="none">
            Trailing
          </Text>
        }
      />
      <Box bg="bg" p="xl" style={{ minHeight: "40vh" }}>
        Site footer region — dock releases without layout jump.
      </Box>
    </Box>
  ),
};
