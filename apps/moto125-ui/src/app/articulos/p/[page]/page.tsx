import "server-only";

import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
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

type Props = {
  params: Promise<{ page: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(
  props: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const pageNum = Number(params.page);
  const title = pageNum > 1 ? `Artículos (Página ${pageNum})` : "Artículos";
  const canonical = pageNum <= 1 ? "/articulos" : `/articulos/p/${pageNum}`;

  return {
    title,
    alternates: { canonical },
    robots: { index: true, follow: true },
  };
}

export default async function ArticulosPagedPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const pageNum = Number(params.page);
  if (!Number.isFinite(pageNum) || pageNum < 1) notFound();

  const state: ContentCacheRootState = await getMirrorState();
  const universe = state.data.articles ?? [];
  const query = parseArticleCatalogSearchParams(searchParams);
  const facets = buildArticleFacetOptions(universe, query);
  const filtered = filterArticles(universe, query);
  const { slice, info } = paginate(filtered, pageNum, PAGE_SIZE);

  if (slice.length === 0 && pageNum > 1) notFound();

  const pathname = "/articulos";

  return (
    <ArticlesListClient
      title={`${esMessages.nav.articulos} — Página ${info.page}`}
      titleVisuallyHidden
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
