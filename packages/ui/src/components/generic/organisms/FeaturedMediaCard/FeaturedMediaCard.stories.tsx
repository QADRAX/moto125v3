import type { Meta, StoryObj } from "@storybook/react";
import { FeaturedMediaCard } from "./FeaturedMediaCard";
import { mapArticleToFeaturedItem } from "../../../moto125/mappers/mediaCardMappers";
import { articleFeaturedHero, articlesCardGrid } from "../../../../fixtures/loaders";

const meta: Meta<typeof FeaturedMediaCard> = {
  title: "Generic/Organisms/FeaturedMediaCard",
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
