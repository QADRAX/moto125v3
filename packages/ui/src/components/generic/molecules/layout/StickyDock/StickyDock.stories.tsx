"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { StickyDock } from "./StickyDock.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text as UiText } from "../../../atoms/typography/Text/Text.js";

const meta: Meta<typeof StickyDock> = {
  title: "Generic/Molecules/Layout/StickyDock",
  component: StickyDock,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof StickyDock>;

export const Default: Story = {
  render: () => (
    <Box style={{ minHeight: "80vh" }}>
      <StickyDock
        leading={
          <UiText component="span" variant="brandWordmarkCompact" weight="bold">
            Demo
          </UiText>
        }
        actions={
          <UiText component="span" variant="micro">
            Actions
          </UiText>
        }
      />
      <Box p="md">Page body</Box>
    </Box>
  ),
};
