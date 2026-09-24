import type { Meta, StoryObj } from "@storybook/react";
import { HomeFeaturedGrid } from "./HomeFeaturedGrid";
import { mapArticleToFeaturedItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import { articlesCardGrid } from "../../../../fixtures/loaders";

const meta: Meta<typeof HomeFeaturedGrid> = {
  title: "Moto125/Molecules/Media/HomeFeaturedGrid",
  component: HomeFeaturedGrid,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof HomeFeaturedGrid>;

export const Default: Story = {
  args: {
    hero: mapArticleToFeaturedItem(articlesCardGrid[0]),
    items: articlesCardGrid.slice(1, 4).map(mapArticleToFeaturedItem),
  },
};
