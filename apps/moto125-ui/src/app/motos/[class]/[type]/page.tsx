import "server-only";
import { notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { MotoClass, MotoType, Moto } from "@moto125/api-client";
import {
  buildCatalogIconIndex,
  buildCatalogPopularityIndex,
  buildMotoFacetOptions,
  filterMotos,
  flattenMotoPopularity,
  parseMotoCatalogSearchParams,
  serializeMotoCatalogQuery,
  slugify,
  buildMotosByTypeTrail,
  taxonomyTypeCrumbLabel,
  esMessages,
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
  const typeTitle =
    taxonomyTypeCrumbLabel(mt, mc.name) || mt.fullName || mt.name || "";
  return {
    title: `${typeTitle} — ${mc.name}`,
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
  const popularityByMotoId = flattenMotoPopularity(
    buildCatalogPopularityIndex(state.data?.articles, { motos: universe }),
  );
  const motos = filterMotos(universe, query, { popularityByMotoId });

  const typeTitle =
    taxonomyTypeCrumbLabel(mt, mc.name) ||
    mt.fullName ||
    mt.name ||
    mt.documentId;

  return (
    <MotosByTypeClient
      title={typeTitle}
      motos={motos}
      pathname={pathname}
      query={query}
      facets={facets}
      popularityByMotoId={popularityByMotoId}
      iconCatalog={{
        companies: state.data?.companies,
        motoTypes: state.data?.taxonomies?.motoTypes,
        motoClasses: state.data?.taxonomies?.motoClasses,
      }}
      breadcrumbs={buildMotosByTypeTrail({
        copy: {
          classes: esMessages.motos.classesCrumb,
        },
        className: mc.name,
        classSlug: params.class,
        type: mt,
        hrefQuery,
      })}
    />
  );
}
