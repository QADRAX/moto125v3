import type { Meta, StoryObj } from "@storybook/react";
import { ArticlesListView } from "./ArticlesListView";
import { listArticles } from "@moto125/ui-fixtures/loaders";
import {
  fixtureLimitControl,
  fixtureMirrorStats,
} from "../../../../../__stories__/fixtureControls";
import {
  buildArticleFacetOptions,
  buildArticleTypeMenuOptions,
  buildArticlesIndexTrail,
  filterArticles,
  paginateItems,
  serializeArticleCatalogQuery,
} from "../../../../../utils/catalog/index";
import { esMessages } from "../../../../../messages/es";

type StoryArgs = { limit: number; page: number };

const meta: Meta<StoryArgs> = {
  title: "Moto125/Organisms/Article/ArticlesListView",
  parameters: { layout: "fullscreen" },
  args: {
    limit: Math.min(48, fixtureMirrorStats.articles),
    page: 1,
  },
  argTypes: {
    limit: fixtureLimitControl(fixtureMirrorStats.articles),
    page: { control: { type: "number", min: 1, max: 10 } },
  },
};
export default meta;

/** Interactive browse (filters / type / sort / view update the grid in-story). */
export const Interactive: StoryObj<StoryArgs> = {
  render: ({ limit }) => {
    const universe = listArticles({ withCover: true, limit });
    return (
      <ArticlesListView
        title="Artículos"
        articles={universe}
        breadcrumbs={buildArticlesIndexTrail(esMessages.nav.articulos)}
        enableFilters
        articleTypes={buildArticleTypeMenuOptions({
          universe,
          allLabel: esMessages.nav.allArticles,
        }).slice(1)}
      />
    );
  },
};

/** URL / paginated mode (matches production Next wiring). */
export const FromMirror: StoryObj<StoryArgs> = {
  render: ({ limit, page }) => {
    const universe = listArticles({ withCover: true, limit });
    const query = {};
    const facets = buildArticleFacetOptions(universe, query);
    const filtered = filterArticles(universe, query);
    const pageSize = 12;
    const {
      slice,
      page: safePage,
      totalPages,
    } = paginateItems(filtered, page, pageSize);
    const pathname = "/articulos";
    const articleTypes = buildArticleTypeMenuOptions({
      facets,
      allLabel: esMessages.nav.allArticles,
    }).slice(1);
    return (
      <ArticlesListView
        title="Artículos"
        articles={slice}
        breadcrumbs={buildArticlesIndexTrail(esMessages.nav.articulos)}
        pathname={pathname}
        query={query}
        facets={facets}
        enableFilters
        articleTypes={articleTypes}
        activeTipo="all"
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
    );
  },
};
