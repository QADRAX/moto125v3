import "server-only";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
import {
  buildArticleFacetOptions,
  buildArticlesByTypeTrail,
  esMessages,
  filterArticles,
  parseArticleCatalogSearchParams,
  serializeArticleCatalogQuery,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import { paginate } from "@/server/pagination";
import { toUpperCamelCase } from "@/utils/utils";
import { PAGE_SIZE } from "@/constants";
import ArticlesListClient from "@/components/articles/ArticlesListClient";
import { listArticleTypeOptions } from "@/server/articleTypes";
import { projectArticlesForListCard } from "@/server/projectArticleCard";

type Props = {
  params: Promise<{ tipo: string; page: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(
  props: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const pageNum = Number(params.page);
  const human = toUpperCamelCase(params.tipo);
  return {
    title: `Artículos de ${human} (Página ${pageNum})`,
    alternates: {
      canonical:
        pageNum <= 1
          ? `/articulos/tipo/${params.tipo}`
          : `/articulos/tipo/${params.tipo}/p/${pageNum}`,
    },
  };
}

export default async function ArticulosTipoPagedPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const pageNum = Number(params.page);
  if (!Number.isFinite(pageNum) || pageNum < 1) notFound();

  const state: ContentCacheRootState = await getMirrorState();
  const universe = state.data.articles ?? [];
  const baseQuery = parseArticleCatalogSearchParams(searchParams);
  const filterQuery = {
    ...baseQuery,
    tipos: [params.tipo.toLowerCase()],
  };
  const facets = buildArticleFacetOptions(universe, filterQuery);
  const filtered = filterArticles(universe, filterQuery);
  const { slice, info } = paginate(filtered, pageNum, PAGE_SIZE);
  if (slice.length === 0 && pageNum > 1) notFound();

  const human = toUpperCamelCase(params.tipo);
  const pathname = `/articulos/tipo/${params.tipo}`;
  const hrefQuery = serializeArticleCatalogQuery(baseQuery);

  return (
    <ArticlesListClient
      title={`${human} — Página ${info.page}`}
      articles={projectArticlesForListCard(slice)}
      breadcrumbs={buildArticlesByTypeTrail({
        articlesLabel: esMessages.nav.articulos,
        typeLabel: human,
        hrefQuery,
      })}
      pathname={pathname}
      query={baseQuery}
      facets={facets}
      articleTypes={listArticleTypeOptions(state)}
      activeTipo={params.tipo.toLowerCase()}
      pagination={{
        page: info.page,
        totalPages: info.totalPages,
      }}
    />
  );
}
