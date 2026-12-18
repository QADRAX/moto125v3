import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { ArticleView } from "../../components/moto125/organisms/article/ArticleView/ArticleView";
import { selectRelatedArticles } from "../../moto125/utils/selectRelatedArticles.js";
import {
  listArticles,
  requireArticleBySlug,
} from "@moto125/ui-fixtures/loaders";
import {
  articleSlugControl,
  fixtureDefaults,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../fixtureControls";

type StoryArgs = {
  articleSlug: string;
  relatedLimit: number;
};

const meta: Meta<StoryArgs> = {
  title: "Pages/Articulo",
  parameters: { layout: "fullscreen" },
  args: {
    articleSlug: fixtureDefaults.articleDetailSlug,
    relatedLimit: Math.min(8, fixtureMirrorStats.articles),
  },
  argTypes: {
    articleSlug: articleSlugControl({ withContent: true }),
    relatedLimit: fixtureLimitControl(fixtureMirrorStats.articles),
  },
};
export default meta;

export const ArticuloDetail: StoryObj<StoryArgs> = {
  name: "Artículo completo (/[slug])",
  render: ({ articleSlug, relatedLimit }) => {
    const article = requireArticleBySlug(articleSlug);
    const related = selectRelatedArticles(
      listArticles({ withCover: true }),
      article,
      relatedLimit,
      relatedLimit * 2,
    );
    return (
      <PageShell>
        <ArticleView article={article} relatedArticles={related} />
      </PageShell>
    );
  },
};
