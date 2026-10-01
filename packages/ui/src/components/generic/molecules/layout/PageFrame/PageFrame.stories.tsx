"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { PageFrame } from "./PageFrame.js";
import { StickyChrome } from "../StickyChrome/StickyChrome.js";
import { PaginationDock } from "../../navigation/PaginationDock/PaginationDock.js";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { Text as UiText } from "../../../atoms/typography/Text/Text.js";

const meta: Meta<typeof PageFrame> = {
  title: "Generic/Molecules/Layout/PageFrame",
  component: PageFrame,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof PageFrame>;

export const WithChromeAndPagination: Story = {
  render: () => (
    <PageFrame
      title="Demo page"
      chrome={
        <StickyChrome
          leading={
            <UiText component="span" variant="label" weight="bold">
              PageFrame
            </UiText>
          }
        />
      }
      pagination={
        <PaginationDock>
          <nav aria-label="Pagination">1 / 3</nav>
        </PaginationDock>
      }
    >
      <Box p="md" style={{ minHeight: "100vh" }}>
        Content
      </Box>
    </PageFrame>
  ),
};
