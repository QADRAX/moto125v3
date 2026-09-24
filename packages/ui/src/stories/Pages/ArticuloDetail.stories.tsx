import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../_helpers/PageShell";
import { ArticleView } from "../../components/moto125/organisms/ArticleView/ArticleView";
import { selectRelatedArticles } from "../../components/moto125/utils/selectRelatedArticles";
import {
  articleDetailFullData,
  articlesCardGrid,
} from "../../fixtures/loaders";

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
