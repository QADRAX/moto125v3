import type { Meta, StoryObj } from "@storybook/react";
import { EntityGrid } from "./EntityGrid";
import { Box } from "../../../atoms/layout/Box/Box";

const meta: Meta<typeof EntityGrid> = {
  title: "Generic/Organisms/Layout/EntityGrid",
  component: EntityGrid,
};
export default meta;

type Story = StoryObj<typeof EntityGrid>;

export const ThreeColumns: Story = {
  render: () => (
    <div className="p-6">
      <EntityGrid columns={3}>
        {["A", "B", "C", "D", "E", "F"].map((label) => (
          <Box
            key={label}
            className="bg-[var(--color-surface-2)] border border-[var(--color-border)] p-8 text-center font-heading"
          >
            {label}
          </Box>
        ))}
      </EntityGrid>
    </div>
  ),
};
