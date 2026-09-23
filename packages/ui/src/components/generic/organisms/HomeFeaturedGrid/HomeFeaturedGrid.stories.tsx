import type { Meta, StoryObj } from "@storybook/react";
import { HomeFeaturedGrid } from "./HomeFeaturedGrid";
import { mapArticleToFeaturedItem } from "../../../moto125/mappers/mediaCardMappers";
import { articlesCardGrid } from "../../../../fixtures/loaders";

const meta: Meta<typeof HomeFeaturedGrid> = {
  title: "Generic/Organisms/HomeFeaturedGrid",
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
