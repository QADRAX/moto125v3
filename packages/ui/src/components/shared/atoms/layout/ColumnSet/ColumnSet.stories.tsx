import type { Meta, StoryObj } from "@storybook/react";
import { Text } from "../../typography/Text/Text";
import { ColumnSet } from "./ColumnSet";

const meta: Meta<typeof ColumnSet> = {
  title: "Shared/Atoms/Layout/ColumnSet",
  component: ColumnSet,
  args: {
    columns: 3,
    children: ["Label", "One", "Two", "Three"].map((label) => (
      <Text key={label} mb="none">
        {label}
      </Text>
    )),
  },
};
export default meta;

export const TableRow: StoryObj<typeof ColumnSet> = {
  args: { variant: "table", striped: true },
};
export const Figures: StoryObj<typeof ColumnSet> = {
  args: { variant: "figures" },
};
