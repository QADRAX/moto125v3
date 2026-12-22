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
import { catalogIconsFromState } from "@/server/catalogIconsFromState";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import { paginate } from "@/server/pagination";
import { parseListPageParts } from "@/server/parseListPageParts";
import ArticlesListClient from "@/components/articles/ArticlesListClient";
import { listArticleTypeOptions } from "@/server/articleTypes";
import { articleExcerpts, resolveArticlesView } from "@/server/articlesView";
import { projectArticlesForListCard } from "@/server/projectArticleCard";
import { parsePageSize } from "@/utils/pageSize";
import { getArticlesWithClasses } from "@/server/articlesWithClasses";

type Props = {
  params: Promise<{ parts?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(
  props: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const pageNum = parseListPageParts(params.parts);
  if (pageNum == null) {
    return { title: "Artículos" };
  }
  const title = pageNum > 1 ? `Artículos (Página ${pageNum})` : "Artículos";
  const canonical = pageNum <= 1 ? "/articulos" : `/articulos/p/${pageNum}`;

  return {
    title,
    description:
      pageNum > 1
        ? `Pruebas, noticias y reportajes de motos y scooters de 125 cc. Página ${pageNum}.`
        : "Pruebas, noticias y reportajes de motos y scooters de 125 cc: todo lo publicado en Moto125.cc, del último lanzamiento a la prueba a fondo.",
    alternates: { canonical },
    robots: { index: true, follow: true },
  };
}

export default async function ArticulosListPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const pageNum = parseListPageParts(params.parts);
  if (pageNum == null) notFound();

  const state: ContentCacheRootState = await getMirrorState();
  const universe = getArticlesWithClasses(state);
  const parsedQuery = parseArticleCatalogSearchParams(searchParams);
  const query = {
    ...parsedQuery,
    view: await resolveArticlesView(parsedQuery),
  };
  const facets = buildArticleFacetOptions(
    universe,
    query,
    catalogIconsFromState(state),
  );
  const filtered = filterArticles(universe, query);
  const pageSize = parsePageSize(searchParams);
  const { slice, info } = paginate(filtered, pageNum, pageSize);

  if (slice.length === 0 && pageNum > 1) notFound();

  const pathname = "/articulos";

  return (
    <ArticlesListClient
      title={
        pageNum > 1
          ? `${esMessages.nav.articulos} — Página ${info.page}`
          : esMessages.nav.articulos
      }
      titleVisuallyHidden={pageNum > 1}
      articles={projectArticlesForListCard(slice)}
      excerpts={articleExcerpts(slice, query.view)}
      breadcrumbs={buildArticlesIndexTrail(esMessages.nav.articulos)}
      pathname={pathname}
      query={query}
      facets={facets}
      articleTypes={listArticleTypeOptions(state)}
      activeTipo="all"
      pagination={{
        page: info.page,
        totalPages: info.totalPages,
        pageSize,
      }}
    />
  );
}
