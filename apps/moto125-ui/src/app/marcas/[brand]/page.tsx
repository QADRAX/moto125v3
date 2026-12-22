import "server-only";

import { notFound, redirect } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Company, Moto } from "@moto125/api-client";
import {
  buildCatalogPopularityIndex,
  catalogHref,
  esMessages,
  flattenMotoPopularity,
  parseMotoCatalogSearchParams,
  selectArticlesForCompany,
  serializeMotoCatalogQuery,
  slugify,
  BrandView,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { BrandJsonLdFromCompany } from "@/components/seo/BrandJsonLd";
import { mediaUrl } from "@/utils/utils";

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
  const count = getMotosByCompany(state, company).length;
  const title = `${company.name}: motos y scooters 125`;
  const description =
    company.description?.trim() ||
    `${count > 1 ? `Los ${count} modelos` : "Los modelos"} de 125 cc de ${company.name}: precios, ficha técnica, pruebas y comparativas en Moto125.cc.`;
  const canonical = "/marcas/" + params.brand;
  const logo = mediaUrl(company.image?.url);
  return {
    title,
    description,
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      images: logo ? [{ url: logo }] : undefined,
    },
    twitter: { title, description },
    alternates: { canonical },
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
  const pathname = `/marcas/${params.brand}`;
  const query = parseMotoCatalogSearchParams(searchParams);
  const hrefQuery = serializeMotoCatalogQuery(query);
  const popularityByMotoId = flattenMotoPopularity(
    buildCatalogPopularityIndex(state.data?.articles, { motos }),
  );
  const brandArticles = selectArticlesForCompany(
    state.data?.articles,
    company,
    { embedded: company.articles },
  );

  return (
    <>
      <BrandJsonLdFromCompany company={company} />
      <BrandView
        company={company}
        breadcrumbs={[
          { label: esMessages.nav.marcas, href: catalogHref("/marcas", hrefQuery) },
          { label: company.name },
        ]}
        relatedArticles={brandArticles.slice(0, 6)}
        articlesTotal={brandArticles.length}
        motos={motos}
        pathname={pathname}
        query={query}
        popularityByMotoId={popularityByMotoId}
      />
    </>
  );
}
