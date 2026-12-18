import "server-only";
import { notFound } from "next/navigation";
import type { Metadata, ResolvingMetadata } from "next";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Company } from "@moto125/api-client";
import {
  buildBrandFacetOptions,
  buildBrandListItems,
  esMessages,
  filterBrandListItems,
  parseBrandCatalogSearchParams,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { catalogIconsFromState } from "@/server/catalogIconsFromState";
import { paginate } from "@/server/pagination";
import { parseListPageParts } from "@/server/parseListPageParts";
import BrandsListClient from "@/components/brands/BrandsListClient";
import { parsePageSize } from "@/utils/pageSize";

type Props = {
  params: Promise<{ parts?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getCompanies(state: ContentCacheRootState): Company[] {
  const list = state?.data?.companies ?? [];
  return list
    .filter(Boolean)
    .slice()
    .sort((a, b) =>
      (a.name ?? "").localeCompare(b.name ?? "", "es", { sensitivity: "base" }),
    );
}

export async function generateMetadata(
  props: Props,
  _parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const pageNum = parseListPageParts(params.parts);
  if (pageNum == null) {
    return { title: "Marcas de motos" };
  }
  const title =
    pageNum > 1 ? `Marcas de motos (Página ${pageNum})` : "Marcas de motos";
  const canonical = pageNum <= 1 ? "/marcas" : `/marcas/p/${pageNum}`;
  return {
    title,
    description: "Explora todas las marcas de motos de moto125.",
    alternates: { canonical },
  };
}

export default async function BrandsListPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const pageNum = parseListPageParts(params.parts);
  if (pageNum == null) notFound();

  const state: ContentCacheRootState = await getMirrorState();
  const companies = getCompanies(state);
  if (!companies.length) notFound();

  const motos = state?.data?.motos ?? [];
  const articles = state?.data?.articles ?? [];
  const query = parseBrandCatalogSearchParams(searchParams);
  const items = buildBrandListItems(companies, motos, articles);
  const facets = buildBrandFacetOptions(
    items,
    query,
    motos,
    catalogIconsFromState(state),
  );
  const filtered = filterBrandListItems(items, query, motos);
  const pageSize = parsePageSize(searchParams);
  const { slice, info } = paginate(filtered, pageNum, pageSize);
  if (slice.length === 0 && pageNum > 1) notFound();

  const pathname = "/marcas";

  return (
    <BrandsListClient
      companies={slice.map((i) => i.company)}
      items={slice}
      breadcrumbs={[{ label: esMessages.nav.marcas }]}
      query={query}
      facets={facets}
      pathname={pathname}
      pagination={{
        page: info.page,
        totalPages: info.totalPages,
        pageSize,
      }}
    />
  );
}
