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
import { catalogIconsFromState } from "@/server/catalogIconsFromState";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import { paginate } from "@/server/pagination";
import { parseListPageParts } from "@/server/parseListPageParts";
import { toUpperCamelCase } from "@/utils/utils";
import ArticlesListClient from "@/components/articles/ArticlesListClient";
import { listArticleTypeOptions } from "@/server/articleTypes";
import { articleExcerpts, resolveArticlesView } from "@/server/articlesView";
import { projectArticlesForListCard } from "@/server/projectArticleCard";
import { parsePageSize } from "@/utils/pageSize";
import { getArticlesWithClasses } from "@/server/articlesWithClasses";

/** What each section is about, for search results. */
const TYPE_DESCRIPTIONS: Record<string, string> = {
  pruebas:
    "Pruebas a fondo de motos y scooters de 125 cc: prestaciones medidas, consumo, comportamiento y precio, para elegir con datos.",
  actualidad:
    "Noticias de motos y scooters de 125 cc: lanzamientos, salones como EICMA, precios y novedades del mercado español.",
  reportajes:
    "Reportajes sobre motos de 125 cc: rutas, pruebas de larga duración, historia y consejos para conducir con carnet B.",
};

type Props = {
  params: Promise<{ tipo: string; parts?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata(
  props: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const pageNum = parseListPageParts(params.parts) ?? 1;
  const human = toUpperCamelCase(params.tipo);
  const base = `/articulos/tipo/${params.tipo}`;
  const lead =
    TYPE_DESCRIPTIONS[params.tipo] ??
    `${human}: artículos sobre motos y scooters de 125 cc en Moto125.cc.`;
  return {
    title:
      pageNum > 1 ? `Artículos de ${human} (Página ${pageNum})` : `Artículos de ${human}`,
    description: pageNum > 1 ? `${lead} Página ${pageNum}.` : lead,
    alternates: {
      canonical: pageNum <= 1 ? base : `${base}/p/${pageNum}`,
    },
  };
}

export default async function ArticulosTipoListPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const pageNum = parseListPageParts(params.parts);
  if (pageNum == null) notFound();

  const state: ContentCacheRootState = await getMirrorState();
  const universe = getArticlesWithClasses(state);
  const parsedQuery = parseArticleCatalogSearchParams(searchParams);
  const baseQuery = {
    ...parsedQuery,
    view: await resolveArticlesView(parsedQuery),
  };
  const filterQuery = {
    ...baseQuery,
    tipos: [params.tipo.toLowerCase()],
  };
  const facets = buildArticleFacetOptions(
    universe,
    filterQuery,
    catalogIconsFromState(state),
  );
  const filtered = filterArticles(universe, filterQuery);
  const pageSize = parsePageSize(searchParams);
  const { slice, info } = paginate(filtered, pageNum, pageSize);
  if (slice.length === 0 && pageNum > 1) notFound();

  const human = toUpperCamelCase(params.tipo);
  const pathname = `/articulos/tipo/${params.tipo}`;
  const hrefQuery = serializeArticleCatalogQuery(baseQuery);

  return (
    <ArticlesListClient
      title={pageNum > 1 ? `${human} — Página ${info.page}` : human}
      articles={projectArticlesForListCard(slice)}
      excerpts={articleExcerpts(slice, baseQuery.view)}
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
        pageSize,
      }}
    />
  );
}
