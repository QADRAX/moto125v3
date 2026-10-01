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
import { paginate } from "@/server/pagination";
import { PAGE_SIZE } from "@/constants";
import BrandsListClient from "@/components/brands/BrandsListClient";

type Props = {
  params: Promise<{ page: string }>;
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
  const pageNum = Number(params.page);
  const title =
    pageNum > 1 ? `Marcas de motos (Página ${pageNum})` : "Marcas de motos";
  const canonical = pageNum <= 1 ? "/marcas" : `/marcas/p/${pageNum}`;
  return {
    title,
    description: "Explora todas las marcas de motos de moto125.",
    alternates: { canonical },
  };
}

export default async function BrandsPagedPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const pageNum = Number(params.page);
  if (!Number.isFinite(pageNum) || pageNum < 1) notFound();

  const state: ContentCacheRootState = await getMirrorState();
  const companies = getCompanies(state);
  if (!companies.length) notFound();

  const motos = state?.data?.motos ?? [];
  const articles = state?.data?.articles ?? [];
  const query = parseBrandCatalogSearchParams(searchParams);
  const items = buildBrandListItems(companies, motos, articles);
  const facets = buildBrandFacetOptions(items, query, motos);
  const filtered = filterBrandListItems(items, query, motos);
  const { slice, info } = paginate(filtered, pageNum, PAGE_SIZE);
  if (slice.length === 0 && pageNum > 1) notFound();

  const pathname = "/marcas";

  return (
    <BrandsListClient
      companies={slice.map((i) => i.company)}
      motos={motos}
      articles={articles}
      breadcrumbs={[{ label: esMessages.nav.marcas }]}
      query={query}
      facets={facets}
      pathname={pathname}
      pagination={{
        page: info.page,
        totalPages: info.totalPages,
      }}
    />
  );
}
