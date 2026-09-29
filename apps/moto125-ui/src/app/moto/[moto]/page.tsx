import "server-only";
import { notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Moto } from "@moto125/api-client";
import {
  catalogHref,
  catalogSlug,
  buildCatalogPopularityIndex,
  findMotoGenerations,
  findRelatedByBrand,
  findRelatedByType,
  flattenMotoPopularity,
  motoCatalogHref,
  parseMotoCatalogSearchParams,
  selectArticlesForMoto,
  serializeMotoCatalogQuery,
  buildMotoDetailTrail,
  esMessages,
  slugify,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { getThumbnailUrl } from "@/utils/utils";
import { MotoProductJsonLdFromMoto } from "@/components/seo/MotoProductJsonLd";
import MotoDetailClient from "@/components/motos/MotoDetailClient";

function findMotoByParam(
  state: ContentCacheRootState,
  param: string,
): Moto | null {
  const motos = state?.data?.motos ?? [];
  return motos.find((m) => m.moto125Id === param) ?? null;
}

function withQuery(
  href: string | undefined,
  query: Record<string, string>,
): string | undefined {
  if (!href) return undefined;
  return catalogHref(href, query);
}

export async function generateMetadata(props: {
  params: Promise<{ moto: string }>;
}) {
  const params = await props.params;
  const state = await getMirrorState();
  const moto = findMotoByParam(state, params.moto);
  if (!moto) return { title: "Moto no encontrada" };

  const cover = moto.images?.[0]?.url
    ? getThumbnailUrl(moto.images[0])
    : undefined;

  return {
    title: moto.fullName ?? moto.modelName,
    description: moto.description ?? undefined,
    openGraph: {
      type: "article",
      images: cover ? [{ url: cover }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      images: cover ? [cover] : undefined,
    },
    alternates: { canonical: "/moto/" + params.moto },
  };
}

export default async function MotoDetailPage(props: {
  params: Promise<{ moto: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const state: ContentCacheRootState = await getMirrorState();
  const moto = findMotoByParam(state, params.moto);

  if (!moto) notFound();

  const catalogQuery = parseMotoCatalogSearchParams(searchParams);
  const hrefQuery = serializeMotoCatalogQuery(catalogQuery);

  const allMotos = state?.data?.motos ?? [];
  const mc = moto.motoType?.motoClass ?? null;
  const mt = moto.motoType ?? null;

  const brandPath = moto.company
    ? `/marcas/${slugify(moto.company.name)}`
    : undefined;

  const crumbs = buildMotoDetailTrail({
    copy: {
      classes: esMessages.motos.classesCrumb,
    },
    className: mc?.name,
    type: mt,
    brandName: moto.company?.name,
    brandHref: brandPath,
    motoLabel: moto.fullName ?? moto.modelName,
    hrefQuery,
  });

  let typeListPath: string | undefined;
  if (mc?.name && (mt?.name || mt?.fullName)) {
    const typeSlug = slugify(mt?.name ?? mt?.fullName ?? "");
    typeListPath = `/motos/${slugify(mc.name)}/${typeSlug}`;
  }

  const generations = findMotoGenerations(allMotos, moto);
  const popularityByMotoId = flattenMotoPopularity(
    buildCatalogPopularityIndex(state.data?.articles, { motos: allMotos }),
  );
  const relatedByType = findRelatedByType(allMotos, moto, {
    activeOnly: true,
    limit: 8,
    popularityByMotoId,
  });
  const relatedByBrand = findRelatedByBrand(allMotos, moto, {
    activeOnly: true,
    limit: 8,
    popularityByMotoId,
  });

  const relatedByTypeHref = typeListPath
    ? motoCatalogHref(typeListPath, {
        ...catalogQuery,
        activeOnly: true,
        marcas: moto.company?.name
          ? [catalogSlug(moto.company.name)]
          : catalogQuery.marcas,
      })
    : undefined;

  const relatedByBrandHref =
    brandPath && mt?.name
      ? motoCatalogHref(brandPath, {
          ...catalogQuery,
          activeOnly: true,
          tipos: [catalogSlug(mt.name)],
        })
      : brandPath
        ? withQuery(brandPath, hrefQuery)
        : undefined;

  const relatedArticles = selectArticlesForMoto(
    state.data?.articles,
    moto,
    { embedded: moto.articles, limit: 24 },
  );

  return (
    <>
      <MotoProductJsonLdFromMoto moto={moto} />
      <MotoDetailClient
        moto={moto}
        breadcrumbs={crumbs}
        relatedArticles={relatedArticles}
        generations={generations}
        relatedByType={relatedByType}
        relatedByTypeHref={relatedByTypeHref}
        relatedByBrand={relatedByBrand}
        relatedByBrandHref={relatedByBrandHref}
        hrefQuery={hrefQuery}
      />
    </>
  );
}
