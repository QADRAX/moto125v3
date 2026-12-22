import "server-only";
import { notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Moto } from "@moto125/api-client";
import {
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
  closestRivals,
  compareHref,
  esMessages,
  slugify,
  splitMotoArticles,
  MotoView,
} from "@moto125/ui";
import { getCompareMotos } from "@/server/compareMotos";
import { getMirrorState } from "@/server/dataMirror";
import { describeMoto } from "@/server/motoSeo";
import { getThumbnailUrl } from "@/utils/utils";
import { MotoProductJsonLdFromMoto } from "@/components/seo/MotoProductJsonLd";

/** One row of comparisons. */
const RIVALS_SHOWN = 4;

function findMotoByParam(
  state: ContentCacheRootState,
  param: string,
): Moto | null {
  const motos = state?.data?.motos ?? [];
  return motos.find((m) => m.moto125Id === param) ?? null;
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

  const title = moto.fullName ?? moto.modelName;
  const description = describeMoto(moto, state);

  return {
    title,
    description,
    openGraph: {
      type: "website",
      url: "/moto/" + params.moto,
      title,
      description,
      images: cover ? [{ url: cover }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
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
    sameEngine: true,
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
      })
    : undefined;

  const motoArticles = selectArticlesForMoto(state.data?.articles, moto, {
    embedded: moto.articles,
  });
  const { about, mentions } = splitMotoArticles(motoArticles, moto);

  const compareMotos = getCompareMotos(state);
  const comparable = compareMotos.find(({ id }) => id === moto.moto125Id);

  return (
    <>
      <MotoProductJsonLdFromMoto moto={moto} />
      <MotoView
        moto={moto}
        breadcrumbs={crumbs}
        relatedArticles={about.slice(0, 6)}
        mentionArticles={mentions.slice(0, 24)}
        articlesTotal={motoArticles.length}
        generations={generations}
        relatedByType={relatedByType}
        relatedByTypeHref={relatedByTypeHref}
        relatedByBrand={relatedByBrand}
        relatedByBrandHref={brandPath}
        compareHref={comparable ? compareHref([comparable.id]) : undefined}
        rivals={
          comparable
            ? closestRivals(comparable, compareMotos, RIVALS_SHOWN)
            : undefined
        }
        hrefQuery={hrefQuery}
      />
    </>
  );
}
