import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from '../PageShell';
import { ArticleView } from "../../components/moto125/organisms/article/ArticleView/ArticleView";
import { selectRelatedArticles } from "../../moto125/utils/selectRelatedArticles.js";
import {
  articleDetailFullData,
  articlesCardGrid,
} from '@moto125/ui-fixtures/loaders';

const meta: Meta = {
  title: "Pages/Articulo",
  parameters: { layout: "fullscreen" },
};
export default meta;

const article = articleDetailFullData;
const related = selectRelatedArticles(
  articlesCardGrid,
  article,
  8,
  16,
);

export const ArticuloDetail: StoryObj = {
  name: "Artículo completo (/[slug])",
  render: () => (
    <PageShell>
      <ArticleView article={article} relatedArticles={related} />
    </PageShell>
  ),
};
