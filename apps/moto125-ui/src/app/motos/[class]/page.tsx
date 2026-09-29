import "server-only";
import { notFound, redirect } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { MotoClass, MotoType } from "@moto125/api-client";
import {
  catalogHref,
  parseMotoCatalogSearchParams,
  serializeMotoCatalogQuery,
  slugify,
  buildMotosTypesTrail,
  esMessages,
  formatMessage,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import MotosTypesClient from "@/components/motos/MotosTypesClient";

function findClassBySlug(
  state: ContentCacheRootState,
  classSlug: string,
): MotoClass | null {
  const classes = state?.data?.taxonomies?.motoClasses ?? [];
  return classes.find((c) => slugify(c.name) === classSlug) ?? null;
}

function getTypesByClass(
  state: ContentCacheRootState,
  motoClass: MotoClass,
): MotoType[] {
  const types = state?.data?.taxonomies?.motoTypes ?? [];
  return types.filter(
    (t) => t.motoClass && t.motoClass.documentId === motoClass.documentId,
  );
}

export async function generateMetadata(props: {
  params: Promise<{ class: string }>;
}) {
  const params = await props.params;
  const state = await getMirrorState();
  const mc = findClassBySlug(state, params.class);
  if (!mc) return { title: "Clase no encontrada" };
  return {
    title: formatMessage(esMessages.motos.typesTitle, { class: mc.name }),
    description: `Explora tipos de ${mc.name}.`,
    alternates: { canonical: "/motos/" + params.class },
  };
}

export default async function MotosTypesByClassPage(props: {
  params: Promise<{ class: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const state: ContentCacheRootState = await getMirrorState();
  const mc = findClassBySlug(state, params.class);
  if (!mc) notFound();

  const motoQuery = parseMotoCatalogSearchParams(searchParams);
  const hrefQuery = serializeMotoCatalogQuery(motoQuery);

  const types = getTypesByClass(state, mc).map((t) => ({
    ...t,
    motoClass: t.motoClass ?? mc,
  }));
  if (!types.length) notFound();

  if (types.length === 1) {
    redirect(
      catalogHref(
        `/motos/${params.class}/${slugify(types[0].name)}`,
        hrefQuery,
      ),
    );
  }

  const motos = (state?.data?.motos ?? []).filter(
    (m) => m.motoType?.motoClass?.documentId === mc.documentId,
  );

  const query = {
    q: motoQuery.q,
    includeActive: motoQuery.includeActive,
    includeHistorical: motoQuery.includeHistorical,
    marcas: motoQuery.marcas,
    powertrain: motoQuery.powertrain,
    engineType: motoQuery.engineType,
    normativa: motoQuery.normativa,
    view: motoQuery.view,
  };

  const pathname = `/motos/${params.class}`;

  return (
    <MotosTypesClient
      title={formatMessage(esMessages.motos.typesTitle, { class: mc.name })}
      motoTypes={types}
      motos={motos}
      breadcrumbs={buildMotosTypesTrail({
        copy: {
          classes: esMessages.motos.classesCrumb,
        },
        className: mc.name,
        hrefQuery,
      })}
      enableFilters
      query={query}
      pathname={pathname}
      classSlug={params.class}
    />
  );
}
