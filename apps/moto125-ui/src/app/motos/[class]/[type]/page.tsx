import "server-only";
import { notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { MotoClass, MotoType, Moto } from "@moto125/api-client";
import {
  buildCatalogIconIndex,
  buildMotoFacetOptions,
  catalogHref,
  filterMotos,
  parseMotoCatalogSearchParams,
  serializeMotoCatalogQuery,
  slugify,
} from "@moto125/ui";
import { getMirrorState } from "@/server/dataMirror";
import MotosByTypeClient from "@/components/motos/MotosByTypeClient";

function findClassBySlug(
  state: ContentCacheRootState,
  classSlug: string,
): MotoClass | null {
  const classes = state?.data?.taxonomies?.motoClasses ?? [];
  return classes.find((c) => slugify(c.name) === classSlug) ?? null;
}

function findTypeBySlug(
  state: ContentCacheRootState,
  typeSlug: string,
): MotoType | null {
  const types = state?.data?.taxonomies?.motoTypes ?? [];
  return types.find((t) => slugify(t.name ?? "") === typeSlug) ?? null;
}

function getMotosByType(state: ContentCacheRootState, type: MotoType): Moto[] {
  const motos = state?.data?.motos ?? [];
  return motos.filter(
    (m) => m.motoType && m.motoType.documentId === type.documentId,
  );
}

export async function generateMetadata(props: {
  params: Promise<{ class: string; type: string }>;
}) {
  const params = await props.params;
  const state = await getMirrorState();
  const mc = findClassBySlug(state, params.class);
  const mt = findTypeBySlug(state, params.type);
  if (!mc || !mt) return { title: "Tipo no encontrado" };
  return {
    title: `${mt.fullName ?? mt.name} — ${mc.name}`,
    description: `Listado de motos ${mt.name} (${mc.name}).`,
    alternates: {
      canonical: "/motos/" + params.class + "/" + params.type,
    },
  };
}

export default async function MotosByTypePage(props: {
  params: Promise<{ class: string; type: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const state: ContentCacheRootState = await getMirrorState();
  const mc = findClassBySlug(state, params.class);
  const mt = findTypeBySlug(state, params.type);
  if (!mc || !mt) notFound();

  const universe = getMotosByType(state, mt);
  const pathname = `/motos/${params.class}/${params.type}`;
  const query = parseMotoCatalogSearchParams(searchParams);
  const hrefQuery = serializeMotoCatalogQuery(query);
  const icons = buildCatalogIconIndex({
    companies: state.data?.companies,
    motoTypes: state.data?.taxonomies?.motoTypes,
    motoClasses: state.data?.taxonomies?.motoClasses,
  });
  const facets = buildMotoFacetOptions(universe, query, icons);
  const motos = filterMotos(universe, query);

  return (
    <MotosByTypeClient
      title={mt.fullName ?? mt.name ?? mt.documentId}
      motos={motos}
      pathname={pathname}
      query={query}
      facets={facets}
      breadcrumbs={[
        { label: "Motos", href: catalogHref("/motos", hrefQuery) },
        {
          label: mc.name,
          href: catalogHref(`/motos/${params.class}`, hrefQuery),
        },
        { label: mt.fullName ?? mt.name ?? "" },
      ]}
    />
  );
}
