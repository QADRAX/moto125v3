"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { StickyChrome } from "./StickyChrome.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text as UiText } from "../../../atoms/typography/Text/Text.js";

const meta: Meta<typeof StickyChrome> = {
  title: "Generic/Molecules/Layout/StickyChrome",
  component: StickyChrome,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof StickyChrome>;

export const Default: Story = {
  render: () => (
    <Box style={{ minHeight: "80vh" }}>
      <StickyChrome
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
