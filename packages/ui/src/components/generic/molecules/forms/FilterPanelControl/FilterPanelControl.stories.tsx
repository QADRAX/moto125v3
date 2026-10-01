"use client";

import type { Meta, StoryObj } from "@storybook/react";
import { FilterPanelControl } from "./FilterPanelControl";
import { Box } from "../../../atoms/layout/Box/Box";

const meta: Meta<typeof FilterPanelControl> = {
  title: "Generic/Molecules/Forms/FilterPanelControl",
  component: FilterPanelControl,
};
export default meta;

type Story = StoryObj<typeof FilterPanelControl>;

export const Default: Story = {
  render: () => (
    <Box position="relative" p="md">
      <FilterPanelControl label="Filters" badge={2}>
        <div>Facet controls</div>
      </FilterPanelControl>
    </Box>
  ),
};
