import "server-only";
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
  params: Promise<{ tipo: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(
  props: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const human = toUpperCamelCase(params.tipo);
  return {
    title: `Artículos de ${human}`,
    alternates: { canonical: `/articulos/tipo/${params.tipo}` },
  };
}

export default async function ArticulosTipoIndexPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const state: ContentCacheRootState = await getMirrorState();
  const universe = state.data.articles ?? [];
  const baseQuery = parseArticleCatalogSearchParams(searchParams);
  const filterQuery = {
    ...baseQuery,
    tipos: [params.tipo.toLowerCase()],
  };
  const facets = buildArticleFacetOptions(universe, filterQuery);
  const filtered = filterArticles(universe, filterQuery);
  const { slice, info } = paginate(filtered, 1, PAGE_SIZE);
  const human = toUpperCamelCase(params.tipo);
  const pathname = `/articulos/tipo/${params.tipo}`;
  const hrefQuery = serializeArticleCatalogQuery(baseQuery);

  return (
    <ArticlesListClient
      title={human}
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
