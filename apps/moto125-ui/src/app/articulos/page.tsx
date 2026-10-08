import "server-only";
import type { Metadata } from "next";
import {
  buildArticleFacetOptions,
  buildArticlesIndexTrail,
  esMessages,
  filterArticles,
  parseArticleCatalogSearchParams,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import { paginate } from "@/server/pagination";
import { PAGE_SIZE } from "@/constants";
import ArticlesListClient from "@/components/articles/ArticlesListClient";
import { listArticleTypeOptions } from "@/server/articleTypes";
import { projectArticlesForListCard } from "@/server/projectArticleCard";

export const metadata: Metadata = {
  title: "Artículos",
  description: "Listado de artículos de moto125.cc",
  alternates: { canonical: "/articulos" },
};

export default async function ArticulosIndexPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParams = await props.searchParams;
  const state: ContentCacheRootState = await getMirrorState();
  const universe = state.data.articles ?? [];
  const query = parseArticleCatalogSearchParams(searchParams);
  const facets = buildArticleFacetOptions(universe, query);
  const filtered = filterArticles(universe, query);
  const { slice, info } = paginate(filtered, 1, PAGE_SIZE);
  const pathname = "/articulos";

  return (
    <ArticlesListClient
      title={esMessages.nav.articulos}
      articles={projectArticlesForListCard(slice)}
      breadcrumbs={buildArticlesIndexTrail(esMessages.nav.articulos)}
      pathname={pathname}
      query={query}
      facets={facets}
      articleTypes={listArticleTypeOptions(state)}
      activeTipo="all"
      pagination={{
        page: info.page,
        totalPages: info.totalPages,
      }}
    />
  );
}
