import type { Meta, StoryObj } from "@storybook/react";
import { PageShell } from "../PageShell";
import { ArticlesListView } from "../../components/moto125/organisms/article/ArticlesListView/ArticlesListView";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import {
  articleTypeControl,
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../fixtureControls";
import {
  buildArticleFacetOptions,
  buildArticlesByTypeTrail,
  buildArticlesIndexTrail,
  catalogSlug,
  filterArticles,
  paginateItems,
  serializeArticleCatalogQuery,
} from "../../utils/catalog/index";
import { esMessages } from "../../messages/es";

const PAGE_SIZE = 12;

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
    limit: Math.min(48, fixtureMirrorStats.articles),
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
  render: ({ limit, page }) => {
    const universe = listArticles({ withCover: true, limit });
    const query = {};
    const facets = buildArticleFacetOptions(universe, query);
    const filtered = filterArticles(universe, query);
    const { slice, page: safePage, totalPages } = paginateItems(
      filtered,
      page,
      PAGE_SIZE,
    );
    const pathname = "/articulos";
    return (
      <PageShell>
        <ArticlesListView
          title="Artículos"
          articles={slice}
          breadcrumbs={buildArticlesIndexTrail(esMessages.nav.articulos)}
          pathname={pathname}
          query={query}
          facets={facets}
          enableFilters
          showTipoFacet
          pagination={{
            page: safePage,
            totalPages,
            hrefSpec: {
              pathname,
              pagePathPrefix: `${pathname}/p`,
              query: serializeArticleCatalogQuery(query),
            },
          }}
        />
      </PageShell>
    );
  },
};

export const PorTipo: StoryObj<StoryArgs> = {
  name: "Por tipo (/articulos/tipo/[tipo])",
  args: { articleType: "Pruebas" },
  render: ({ articleType, limit, page }) => {
    const universe = listArticles({ withCover: true, limit });
    const typeLabel = articleType || "Tipo";
    const tipoSlug = catalogSlug(typeLabel);
    const baseQuery = {};
    const filterQuery = { ...baseQuery, tipos: [tipoSlug] };
    const facets = buildArticleFacetOptions(universe, filterQuery);
    const filtered = filterArticles(universe, filterQuery);
    const { slice, page: safePage, totalPages } = paginateItems(
      filtered,
      page,
      PAGE_SIZE,
    );
    const pathname = `/articulos/tipo/${tipoSlug}`;
    return (
      <PageShell>
        <ArticlesListView
          title={typeLabel}
          articles={slice}
          breadcrumbs={buildArticlesByTypeTrail({
            articlesLabel: esMessages.nav.articulos,
            typeLabel,
          })}
          pathname={pathname}
          query={baseQuery}
          facets={facets}
          enableFilters
          showTipoFacet={false}
          pagination={{
            page: safePage,
            totalPages,
            hrefSpec: {
              pathname,
              pagePathPrefix: `${pathname}/p`,
              query: serializeArticleCatalogQuery(baseQuery),
            },
          }}
        />
      </PageShell>
    );
  },
};
