import "server-only";

import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Company, Moto, MotoClass, MotoType } from "@moto125/api-client";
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
  type MotoCatalogQuery,
  type MotoFacetOptions,
  type BreadcrumbItem,
} from "@moto125/ui";
import { paginate } from "@/server/pagination";
import { PAGE_SIZE } from "@/constants";

export function findMotoClassBySlug(
  state: ContentCacheRootState,
  classSlug: string,
): MotoClass | null {
  const classes = state?.data?.taxonomies?.motoClasses ?? [];
  return classes.find((c) => slugify(c.name) === classSlug) ?? null;
}

export function findMotoTypeBySlug(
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

export type MotosByTypePageModel = {
  title: string;
  pathname: string;
  query: MotoCatalogQuery;
  facets: MotoFacetOptions;
  motos: Moto[];
  popularityByMotoId: Record<string, number>;
  breadcrumbs: BreadcrumbItem[];
  iconCatalog?: {
    companies?: Company[];
    motoTypes?: MotoType[];
    motoClasses?: MotoClass[];
  };
  pagination: {
    page: number;
    totalPages: number;
  };
  emptyPage: boolean;
};

export function buildMotosByTypePageModel(opts: {
  state: ContentCacheRootState;
  classSlug: string;
  typeSlug: string;
  searchParams: Record<string, string | string[] | undefined>;
  page: number;
}): MotosByTypePageModel | null {
  const mc = findMotoClassBySlug(opts.state, opts.classSlug);
  const mt = findMotoTypeBySlug(opts.state, opts.typeSlug);
  if (!mc || !mt) return null;

  const universe = getMotosByType(opts.state, mt);
  const pathname = `/motos/${opts.classSlug}/${opts.typeSlug}`;
  const query = parseMotoCatalogSearchParams(opts.searchParams);
  const hrefQuery = serializeMotoCatalogQuery(query);
  const icons = buildCatalogIconIndex({
    companies: opts.state.data?.companies,
    motoTypes: opts.state.data?.taxonomies?.motoTypes,
    motoClasses: opts.state.data?.taxonomies?.motoClasses,
  });
  const facets = buildMotoFacetOptions(universe, query, icons);
  const popularityByMotoId = flattenMotoPopularity(
    buildCatalogPopularityIndex(opts.state.data?.articles, { motos: universe }),
  );
  const filtered = filterMotos(universe, query, { popularityByMotoId });
  const { slice, info } = paginate(filtered, opts.page, PAGE_SIZE);

  const typeTitle =
    taxonomyTypeCrumbLabel(mt, mc.name) ||
    mt.fullName ||
    mt.name ||
    mt.documentId;

  // URL-controlled clients trust `facets` + `motos` slice; skip shipping
  // full popularity map / taxonomy icon catalogs.
  const slicePopularity: Record<string, number> = {};
  for (const m of slice) {
    const score = popularityByMotoId[m.documentId];
    if (score != null) slicePopularity[m.documentId] = score;
  }

  return {
    title: typeTitle,
    pathname,
    query,
    facets,
    motos: slice,
    popularityByMotoId: slicePopularity,
    breadcrumbs: buildMotosByTypeTrail({
      copy: {
        classes: esMessages.motos.classesCrumb,
      },
      className: mc.name,
      classSlug: opts.classSlug,
      type: mt,
      hrefQuery,
    }),
    iconCatalog: undefined,
    pagination: {
      page: info.page,
      totalPages: info.totalPages,
    },
    emptyPage: slice.length === 0 && opts.page > 1,
  };
}
