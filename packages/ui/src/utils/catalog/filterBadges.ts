import type {
  ArticleCatalogQuery,
  BrandCatalogQuery,
  MotoCatalogQuery,
  TaxonomyNavQuery,
} from "./types.js";

/** +1 when “Mostrar descatalogadas” / hist is on. */
function countHistoricalBadge(query: {
  includeHistorical?: boolean;
  includeActive?: boolean;
  activeOnly?: boolean;
}): number {
  if (query.includeHistorical === true) return 1;
  // Legacy moto URLs that only set activeOnly=false.
  if (
    query.includeHistorical === undefined &&
    query.includeActive === undefined &&
    query.activeOnly === false
  ) {
    return 1;
  }
  return 0;
}

/** Count discrete facet selections for BrowseLayout filters badge. */
export function countMotoFiltersBadge(query: MotoCatalogQuery): number {
  let n = 0;
  n += query.marcas?.length ?? 0;
  n += query.tipos?.length ?? 0;
  n += query.clases?.length ?? 0;
  n += query.powertrain?.length ?? 0;
  n += query.normativa?.length ?? 0;
  n += query.engineType?.length ?? 0;
  if (query.yearMin != null || query.yearMax != null) n += 1;
  if (query.priceMin != null || query.priceMax != null) n += 1;
  n += countHistoricalBadge(query);
  return n;
}

export function countBrandFiltersBadge(query: BrandCatalogQuery): number {
  let n =
    (query.tipos?.length ?? 0) +
    (query.clases?.length ?? 0) +
    (query.powertrain?.length ?? 0);
  n += countHistoricalBadge(query);
  if (query.withActiveMotos === false) n += 1;
  return n;
}

export function countArticleFiltersBadge(query: ArticleCatalogQuery): number {
  return (
    (query.marcas?.length ?? 0) +
    (query.tiposMoto?.length ?? 0) +
    (query.clasesMoto?.length ?? 0) +
    (query.motos?.length ?? 0)
  );
}

export function countTaxonomyFiltersBadge(query: TaxonomyNavQuery): number {
  let n =
    (query.marcas?.length ?? 0) +
    (query.powertrain?.length ?? 0) +
    (query.normativa?.length ?? 0) +
    (query.engineType?.length ?? 0);
  n += countHistoricalBadge(query);
  return n;
}
