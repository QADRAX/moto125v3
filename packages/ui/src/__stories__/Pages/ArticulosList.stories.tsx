import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { ArticlesListView } from "../../components/moto125/organisms/article/ArticlesListView/ArticlesListView";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import {
  articleTypeControl,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../fixtureControls";
import { slugify } from "../../utils/slugify";

type StoryArgs = {
  articleType: string;
  limit: number;
  page: number;
};

const meta: Meta<StoryArgs> = {
  title: "Pages/Articulos",
  parameters: { layout: "fullscreen" },
  args: {
    articleType: "",
    limit: Math.min(12, fixtureMirrorStats.articles),
    page: 1,
  },
  argTypes: {
    articleType: articleTypeControl(),
    limit: fixtureLimitControl(fixtureMirrorStats.articles),
    page: { control: { type: "number", min: 1, max: 20 } },
  },
};
export default meta;

export const Listado: StoryObj<StoryArgs> = {
  name: "Listado (/articulos)",
  render: ({ articleType, limit, page }) => {
    const all = listArticles({
      withCover: true,
      type: articleType || undefined,
    });
    const pageSize = Math.max(1, limit);
    const totalPages = Math.max(1, Math.ceil(all.length / pageSize));
    const safePage = Math.min(page, totalPages);
    const start = (safePage - 1) * pageSize;
    const articles = all.slice(start, start + pageSize);
    const baseHref = articleType
      ? `/articulos/tipo/${slugify(articleType)}`
      : "/articulos";
    const title = articleType || "Artículos";
    return (
      <PageShell>
        <ArticlesListView
          title={title}
          articles={articles}
          pagination={{ baseHref, page: safePage, totalPages }}
        />
      </PageShell>
    );
  },
};
