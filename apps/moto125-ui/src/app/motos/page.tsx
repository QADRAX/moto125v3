import "server-only";
import { redirect, notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { MotoClass } from "@moto125/api-client";
import {
  catalogHref,
  parseMotoCatalogSearchParams,
  serializeMotoCatalogQuery,
  slugify,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import MotosClassesClient from "@/components/motos/MotosClassesClient";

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

  return (
    <MotosClassesClient
      motoClasses={classes}
      motos={motos}
      breadcrumbs={[{ label: "Motos" }]}
      enableFilters
      query={query}
      pathname="/motos"
    />
  );
}

export async function generateMetadata() {
  return {
    title: "Motos por clase",
    description: "Explora scooters y motos por clase.",
    alternates: { canonical: "/motos" },
  };
}
