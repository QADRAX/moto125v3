import type { Meta, StoryObj } from "@storybook/react";
import { ArticleFooter } from "./ArticleFooter";
import { articleDetailFullData } from "../../../../../fixtures/loaders";

const meta: Meta<typeof ArticleFooter> = {
  title: "Moto125/Organisms/Article/ArticleFooter",
  component: ArticleFooter,
};
export default meta;

type Story = StoryObj<typeof ArticleFooter>;

export const WithTags: Story = {
  args: {
    article: articleDetailFullData,
  },
};

export const NoTags: Story = {
  args: {
    article: { ...articleDetailFullData, tags: [] },
  },
};
