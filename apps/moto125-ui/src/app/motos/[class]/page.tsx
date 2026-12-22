import "server-only";
import { notFound, redirect } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { MotoClass, MotoType } from "@moto125/api-client";
import {
  buildTaxonomyNavFacets,
  catalogHref,
  filterMotoTypes,
  parseMotoCatalogSearchParams,
  serializeMotoCatalogQuery,
  slugify,
  buildMotosTypesTrail,
  esMessages,
  formatMessage,
  MotosTypesView,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { catalogIconsFromState } from "@/server/catalogIconsFromState";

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
    description: `${mc.name} de 125 cc por tipo: modelos, precios, ficha técnica, pruebas y comparativas en Moto125.cc.`,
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
  };

  const filteredTypes = filterMotoTypes(types, motos, query);
  const facets = buildTaxonomyNavFacets(
    motos,
    query,
    catalogIconsFromState(state),
  );
  const counts = Object.fromEntries(
    filteredTypes.map((t) => [t.documentId, t.matchCount]),
  );

  const pathname = `/motos/${params.class}`;

  return (
    <MotosTypesView
      title={formatMessage(esMessages.motos.typesTitle, { class: mc.name })}
      motoTypes={filteredTypes}
      counts={counts}
      facets={facets}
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
