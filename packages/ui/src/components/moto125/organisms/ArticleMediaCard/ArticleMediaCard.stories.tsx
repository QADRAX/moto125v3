import type { Meta, StoryObj } from "@storybook/react";
import { ArticleMediaCard } from "./ArticleMediaCard";
import { articleFeaturedHero } from "../../../../fixtures/loaders";

const meta: Meta<typeof ArticleMediaCard> = {
  title: "moto125/Organisms/ArticleMediaCard",
  component: ArticleMediaCard,
};
export default meta;

type Story = StoryObj<typeof ArticleMediaCard>;

export const FromFixture: Story = {
  args: {
    article: articleFeaturedHero,
  },
};

export const Emphasis: Story = {
  args: {
    article: articleFeaturedHero,
    size: "large",
  },
};
