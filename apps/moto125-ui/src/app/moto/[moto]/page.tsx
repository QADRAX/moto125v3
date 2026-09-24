import "server-only";
import { notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Moto } from "@moto125/api-client";
import {
  catalogSlug,
  findMotoGenerations,
  findRelatedByBrand,
  findRelatedByType,
  motoCatalogHref,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { getThumbnailUrl, slugify } from "@/utils/utils";
import { MotoProductJsonLdFromMoto } from "@/components/seo/MotoProductJsonLd";
import MotoDetailClient from "@/components/motos/MotoDetailClient";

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
}) {
  const params = await props.params;
  const state: ContentCacheRootState = await getMirrorState();
  const moto = findMotoByParam(state, params.moto);

  if (!moto) notFound();

  const allMotos = state?.data?.motos ?? [];
  const mc = moto.motoType?.motoClass ?? null;
  const mt = moto.motoType ?? null;

  const crumbs: Array<{ label: string; href?: string }> = [
    { label: "Motos", href: "/motos" },
  ];

  let typeListPath: string | undefined;
  if (mc?.name) {
    const classSlug = slugify(mc.name);
    crumbs.push({ label: mc.name, href: `/motos/${classSlug}` });
  }

  if (mt?.name || mt?.fullName) {
    const typeLabel = mt?.fullName ?? mt?.name!;
    const typeSlug = slugify(mt?.name ?? mt?.fullName ?? "");
    const baseSegments = ["", "motos"];
    if (mc?.name) baseSegments.push(slugify(mc.name));
    typeListPath = baseSegments.concat(typeSlug).join("/");
    crumbs.push({ label: typeLabel, href: typeListPath });
  }

  let brandPath: string | undefined;
  if (moto.company) {
    const companyNameSlug = slugify(moto.company.name);
    brandPath = `/marcas/${companyNameSlug}`;
    crumbs.push({ label: moto.company.name, href: brandPath });
  }

  crumbs.push({ label: moto.fullName ?? moto.modelName });

  const generations = findMotoGenerations(allMotos, moto);
  const relatedByType = findRelatedByType(allMotos, moto, {
    activeOnly: true,
    limit: 8,
  });
  const relatedByBrand = findRelatedByBrand(allMotos, moto, {
    activeOnly: true,
    limit: 8,
  });

  const relatedByTypeHref = typeListPath
    ? motoCatalogHref(typeListPath, {
        activeOnly: true,
        marcas: moto.company?.name
          ? [catalogSlug(moto.company.name)]
          : undefined,
      })
    : undefined;

  const relatedByBrandHref =
    brandPath && mt?.name
      ? motoCatalogHref(brandPath, {
          activeOnly: true,
          tipos: [catalogSlug(mt.name)],
        })
      : brandPath;

  return (
    <>
      <MotoProductJsonLdFromMoto moto={moto} />
      <MotoDetailClient
        moto={moto}
        breadcrumbs={crumbs}
        relatedArticles={moto.articles}
        generations={generations}
        relatedByType={relatedByType}
        relatedByTypeHref={relatedByTypeHref}
        relatedByBrand={relatedByBrand}
        relatedByBrandHref={relatedByBrandHref}
      />
    </>
  );
}
