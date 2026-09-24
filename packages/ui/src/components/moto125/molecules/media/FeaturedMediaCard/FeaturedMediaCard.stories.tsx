import type { Meta, StoryObj } from "@storybook/react";
import { FeaturedMediaCard } from "./FeaturedMediaCard";
import { mapArticleToFeaturedItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import { articleFeaturedHero, articlesCardGrid } from "../../../../fixtures/loaders";

const meta: Meta<typeof FeaturedMediaCard> = {
  title: "Moto125/Molecules/Media/FeaturedMediaCard",
  component: FeaturedMediaCard,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof FeaturedMediaCard>;

export const Hero: Story = {
  args: {
    size: "hero",
    item: mapArticleToFeaturedItem(articleFeaturedHero),
  },
};

export const Small: Story = {
  args: {
    size: "small",
    item: mapArticleToFeaturedItem(articlesCardGrid[1] ?? articleFeaturedHero),
  },
};
