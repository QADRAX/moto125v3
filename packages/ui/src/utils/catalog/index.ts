export type {
  MotoCatalogSort,
  ArticleCatalogSort,
  MotoCatalogQuery,
  ArticleCatalogQuery,
  BrandCatalogQuery,
  TaxonomyNavQuery,
  FacetOption,
  MotoFacetOptions,
  ArticleFacetOptions,
  BrandFacetOptions,
  TaxonomyNavFacetOptions,
  SearchTab,
  MotoAvailability,
} from "./types.js";
export { DEFAULT_AVAILABILITY } from "./types.js";

export {
  normalizeSearchText,
  catalogSlug,
  parseCsvParam,
  joinCsvParam,
  parseOptionalInt,
} from "./normalize.js";

export {
  filterMotos,
  findMotoGenerations,
  findRelatedByType,
  findRelatedByBrand,
  isCombustionEngine,
  resolveQueryPowertrain,
} from "./filterMotos.js";

export {
  powertrainValueForMoto,
  powertrainLabel,
  powertrainCardLabel,
  powertrainNormativaTooltip,
  buildMotoCardPowertrainTooltip,
  matchesPowertrain,
  comparePowertrainValues,
  legacyToPowertrain,
} from "./powertrain.js";
export type { PowertrainValue } from "./powertrain.js";

export {
  buildCatalogIconIndex,
  enrichFacetIcons,
  hydrateMotoCatalogImages,
} from "./catalogIcons.js";
export type { CatalogIconIndex } from "./catalogIcons.js";
export {
  filterArticles,
  makeArticleSnippet,
} from "./filterArticles.js";

export {
  buildMotoFacetOptions,
  buildArticleFacetOptions,
  priceBucketToRange,
  priceRangeToBucket,
} from "./facets.js";

export {
  buildBrandListItems,
  filterBrandListItems,
  buildBrandFacetOptions,
  clearBrandCatalogQuery,
  hasActiveBrandFilters,
} from "./brandCatalog.js";
export type { BrandListItem } from "./brandCatalog.js";

export {
  filterMotosForTaxonomyNav,
  filterMotoClasses,
  filterMotoTypes,
  buildTaxonomyNavFacets,
  clearTaxonomyNavQuery,
  hasActiveTaxonomyNavFilters,
} from "./taxonomyNav.js";

export {
  parseMotoCatalogSearchParams,
  parseArticleCatalogSearchParams,
  parseBrandCatalogSearchParams,
  parseSearchTab,
  serializeMotoCatalogQuery,
  serializeArticleCatalogQuery,
  serializeBrandCatalogQuery,
  toSearchParamsString,
  catalogHref,
  motoCatalogHref,
  articleCatalogHref,
  brandCatalogHref,
  toggleFacetValue,
  hasActiveMotoFilters,
  hasActiveArticleFilters,
  clearMotoCatalogQuery,
  clearArticleCatalogQuery,
} from "./searchParams.js";
export type {
  SearchParamsLike,
  SearchParamsRecord,
} from "./searchParams.js";
