import "server-only";
import { notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Company } from "@moto125/api-client";
import { parseBrandCatalogSearchParams, esMessages } from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import BrandsListClient from "@/components/brands/BrandsListClient";

function getCompanies(state: ContentCacheRootState): Company[] {
  const list = state?.data?.companies ?? [];
  return list
    .filter(Boolean)
    .slice()
    .sort((a, b) =>
      (a.name ?? "").localeCompare(b.name ?? "", "es", { sensitivity: "base" }),
    );
}

export default async function BrandsIndexPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParams = await props.searchParams;
  const state: ContentCacheRootState = await getMirrorState();
  const companies = getCompanies(state);
  if (!companies.length) notFound();

  const motos = state?.data?.motos ?? [];
  const articles = state?.data?.articles ?? [];
  const query = parseBrandCatalogSearchParams(searchParams);

  return (
    <BrandsListClient
      companies={companies}
      motos={motos}
      articles={articles}
      breadcrumbs={[{ label: esMessages.nav.marcas }]}
      enableFilters
      query={query}
      pathname="/marcas"
    />
  );
}

export async function generateMetadata() {
  return {
    title: "Marcas de motos",
    description: "Explora todas las marcas de motos de moto125.",
    alternates: { canonical: "/marcas" },
  };
}
