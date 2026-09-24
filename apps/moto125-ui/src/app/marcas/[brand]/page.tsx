import "server-only";

import { notFound, redirect } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Company, Moto } from "@moto125/api-client";
import {
  buildCatalogIconIndex,
  buildMotoFacetOptions,
  catalogHref,
  parseMotoCatalogSearchParams,
  serializeMotoCatalogQuery,
  slugify,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { BrandJsonLdFromCompany } from "@/components/seo/BrandJsonLd";
import BrandDetailClient from "@/components/brands/BrandDetailClient";

function findCompanyBySlug(
  state: ContentCacheRootState,
  brandSlug: string,
): Company | null {
  const companies = state?.data?.companies ?? [];
  return companies.find((c) => slugify(c.name) === brandSlug) ?? null;
}

function getMotosByCompany(
  state: ContentCacheRootState,
  company: Company,
): Moto[] {
  const motos = state?.data?.motos ?? [];
  return motos.filter(
    (m) => m.company && m.company.documentId === company.documentId,
  );
}

export async function generateMetadata(props: {
  params: Promise<{ brand: string }>;
}) {
  const params = await props.params;
  const state = await getMirrorState();
  const company = findCompanyBySlug(state, params.brand);
  if (!company) return { title: "Marca no encontrada" };
  return {
    title: company.name,
    description: company.description ?? undefined,
    openGraph: { title: company.name },
    alternates: { canonical: "/marcas/" + params.brand },
  };
}

export default async function BrandDetailPage(props: {
  params: Promise<{ brand: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const state: ContentCacheRootState = await getMirrorState();
  const company = findCompanyBySlug(state, params.brand);
  if (!company) notFound();

  const canonical = slugify(company.name);
  if (canonical !== params.brand) {
    redirect(`/marcas/${canonical}`);
  }

  const motos = getMotosByCompany(state, company);
  const motoTypes = state?.data?.taxonomies?.motoTypes ?? [];
  const pathname = `/marcas/${params.brand}`;
  const query = parseMotoCatalogSearchParams(searchParams);
  const hrefQuery = serializeMotoCatalogQuery(query);
  const icons = buildCatalogIconIndex({
    companies: state.data?.companies,
    motoTypes: state.data?.taxonomies?.motoTypes,
    motoClasses: state.data?.taxonomies?.motoClasses,
  });
  const facets = buildMotoFacetOptions(motos, query, icons);

  return (
    <>
      <BrandJsonLdFromCompany company={company} />
      <BrandDetailClient
        company={company}
        breadcrumbs={[
          { label: "Marcas", href: catalogHref("/marcas", hrefQuery) },
          { label: company.name },
        ]}
        relatedArticles={company.articles ?? []}
        motos={motos}
        motoTypes={motoTypes}
        pathname={pathname}
        query={query}
        facets={facets}
      />
    </>
  );
}
