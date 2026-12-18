import type { Meta, StoryObj } from "@storybook/react";
import { ArticleView } from "./ArticleView";
import {
  listArticles,
  requireArticleBySlug,
} from "@moto125/ui-fixtures/loaders";
import { selectRelatedArticles } from "../../../../../moto125/utils/selectRelatedArticles.js";
import {
  articleSlugControl,
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";

type StoryArgs = {
  articleSlug: string;
  relatedLimit: number;
};

const meta: Meta<StoryArgs> = {
  title: "Moto125/Organisms/Article/ArticleView",
  parameters: { layout: "fullscreen" },
  args: {
    articleSlug: fixtureDefaults.articleDetailSlug,
    relatedLimit: Math.min(6, fixtureMirrorStats.articles),
  },
  argTypes: {
    articleSlug: articleSlugControl({ withContent: true }),
    relatedLimit: fixtureLimitControl(fixtureMirrorStats.articles),
  },
};
export default meta;

type Story = StoryObj<StoryArgs>;

export const FromMirror: Story = {
  render: ({ articleSlug, relatedLimit }) => {
    const article = requireArticleBySlug(articleSlug);
    const related = selectRelatedArticles(
      listArticles({ withCover: true }),
      article,
      relatedLimit,
      relatedLimit * 2,
    );
    return <ArticleView article={article} relatedArticles={related} />;
  },
};
