import type { Meta, StoryObj } from "@storybook/react";
import { GroupedList } from "./GroupedList";
import { GroupedGrid } from "../GroupedGrid/GroupedGrid";
import { ListItem } from "../../../atoms/layout/ListItem/ListItem";
import { Box } from "../../../atoms/layout/Box/Box";

const meta: Meta = {
  title: "Generic/Molecules/Layout/GroupedListGrid",
};
export default meta;

export const ListMode: StoryObj = {
  render: () => (
    <GroupedList
      groups={[
        {
          id: "scooter",
          label: "Scooter",
          count: 2,
          href: "#scooter",
          children: (
            <>
              <ListItem>Modelo A</ListItem>
              <ListItem>Modelo B</ListItem>
            </>
          ),
        },
        {
          id: "naked",
          label: "Naked",
          count: 1,
          children: <ListItem>Modelo C</ListItem>,
        },
      ]}
    />
  ),
};

export const GridMode: StoryObj = {
  render: () => (
    <GroupedGrid
      gridProps={{ min: "md", gap: "md" }}
      groups={[
        {
          id: "scooter",
          label: "Scooter",
          count: 3,
          children: (
            <>
              {["A", "B", "C"].map((x) => (
                <Box key={x} border="default" p="md">
                  Card {x}
                </Box>
              ))}
            </>
          ),
        },
      ]}
    />
  ),
};
