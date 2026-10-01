"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { PaginationDock } from "./PaginationDock";
import { Box } from "../../../atoms/layout/Box/Box";

const meta: Meta<typeof PaginationDock> = {
  title: "Generic/Molecules/Navigation/PaginationDock",
  component: PaginationDock,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof PaginationDock>;

export const Default: Story = {
  render: () => (
    <Box style={{ minHeight: "120vh" }} p="md">
      <p>Scroll content</p>
      <PaginationDock>
        <nav aria-label="Pagination">Page 1 of 4</nav>
      </PaginationDock>
    </Box>
  ),
};
