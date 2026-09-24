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
};

const meta: Meta<StoryArgs> = {
  title: "Pages/Articulos",
  parameters: { layout: "fullscreen" },
  args: {
    articleType: "",
    limit: Math.min(48, fixtureMirrorStats.articles),
  },
  argTypes: {
    articleType: articleTypeControl(),
    limit: fixtureLimitControl(fixtureMirrorStats.articles),
  },
};
export default meta;

export const Listado: StoryObj<StoryArgs> = {
  name: "Listado (/articulos)",
  render: ({ articleType, limit }) => {
    const all = listArticles({
      withCover: true,
      type: articleType || undefined,
      limit,
    });
    const title = articleType || "Artículos";
    return (
      <PageShell>
        <ArticlesListView
          title={title}
          articles={all}
          enableFilters
          showTipoFacet={!articleType}
        />
      </PageShell>
    );
  },
};

export const PorTipo: StoryObj<StoryArgs> = {
  name: "Por tipo (/articulos/tipo/[tipo])",
  args: { articleType: "Pruebas" },
  render: ({ articleType, limit }) => {
    const all = listArticles({
      withCover: true,
      type: articleType || undefined,
      limit,
    });
    const title = articleType || "Artículos";
    return (
      <PageShell>
        <ArticlesListView
          title={title}
          articles={all}
          enableFilters
          showTipoFacet={false}
          pathname={`/articulos/tipo/${slugify(articleType || "tipo")}`}
        />
      </PageShell>
    );
  },
};
