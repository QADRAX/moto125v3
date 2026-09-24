import type { Meta, StoryObj } from "@storybook/react";
import { ArticleFooter } from "./ArticleFooter";
import { requireArticleBySlug } from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = { articleSlug: string; clearTags?: boolean };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Molecules/Article/ArticleFooter",
  args: {
    articleSlug: fixtureDefaults.articleDetailSlug,
    clearTags: false,
  },
  argTypes: {
    articleSlug: articleSlugControl(),
    clearTags: { control: "boolean", description: "Forzar article.tags = []" },
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ articleSlug, clearTags }) => {
    const article = requireArticleBySlug(articleSlug);
    return (
      <ArticleFooter
        article={clearTags ? { ...article, tags: [] } : article}
      />
    );
  },
};
