import type { Meta, StoryObj } from "@storybook/react";
import { ArticlePageHero } from "./ArticlePageHero";
import { articleFeaturedHero } from '@moto125/ui-fixtures/loaders';

const meta: Meta<typeof ArticlePageHero> = {
  title: "Moto125/Molecules/Article/ArticlePageHero",
  component: ArticlePageHero,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof ArticlePageHero>;

export const Default: Story = {
  args: {
    article: articleFeaturedHero,
  },
};
