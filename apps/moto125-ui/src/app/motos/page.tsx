import "server-only";
import { redirect, notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { MotoClass } from "@moto125/api-client";
import {
  buildTaxonomyNavFacets,
  catalogHref,
  filterMotoClasses,
  parseMotoCatalogSearchParams,
  serializeMotoCatalogQuery,
  slugify,
  buildMotosClassesTrail,
  esMessages,
  MotosClassesView,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import { catalogIconsFromState } from "@/server/catalogIconsFromState";

function getClasses(state: ContentCacheRootState): MotoClass[] {
  return state?.data?.taxonomies?.motoClasses ?? [];
}

export default async function MotosClassesPage(props: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const searchParams = await props.searchParams;
  const state: ContentCacheRootState = await getMirrorState();
  const classes = getClasses(state).filter(Boolean);
  if (!classes.length) notFound();

  const motoQuery = parseMotoCatalogSearchParams(searchParams);
  const hrefQuery = serializeMotoCatalogQuery(motoQuery);

  if (classes.length === 1) {
    const only = classes[0];
    redirect(catalogHref(`/motos/${slugify(only.name)}`, hrefQuery));
  }

  const motos = state?.data?.motos ?? [];
  const query = {
    q: motoQuery.q,
    includeActive: motoQuery.includeActive,
    includeHistorical: motoQuery.includeHistorical,
    marcas: motoQuery.marcas,
    powertrain: motoQuery.powertrain,
    engineType: motoQuery.engineType,
    normativa: motoQuery.normativa,
  };

  const filteredClasses = filterMotoClasses(classes, motos, query);
  const facets = buildTaxonomyNavFacets(
    motos,
    query,
    catalogIconsFromState(state),
  );
  const counts = Object.fromEntries(
    filteredClasses.map((c) => [c.documentId, c.matchCount]),
  );

  return (
    <MotosClassesView
      motoClasses={filteredClasses}
      counts={counts}
      facets={facets}
      breadcrumbs={buildMotosClassesTrail({
        classes: esMessages.motos.classesCrumb,
      })}
      title={esMessages.motos.classesTitle}
      enableFilters
      query={query}
      pathname="/motos"
    />
  );
}

export async function generateMetadata() {
  return {
    title: esMessages.motos.classesTitle,
    description:
      "Catálogo de motos y scooters de 125 cc por clase y tipo: precios, ficha técnica, pruebas y comparativas para conducir con carnet B.",
    alternates: { canonical: "/motos" },
  };
}
