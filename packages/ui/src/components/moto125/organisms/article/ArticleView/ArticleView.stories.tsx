import type { Meta, StoryObj } from "@storybook/react";
import { ArticleView } from "./ArticleView";
import {
  articleDetailFullData,
  articlesCardGrid,
} from "../../../../../fixtures/loaders";

const meta: Meta<typeof ArticleView> = {
  title: "Moto125/Organisms/Article/ArticleView",
  component: ArticleView,
  parameters: { layout: "fullscreen" },
};
export default meta;

type Story = StoryObj<typeof ArticleView>;

export const Default: Story = {
  args: {
    article: articleDetailFullData,
    relatedArticles: articlesCardGrid.slice(0, 6),
  },
};
