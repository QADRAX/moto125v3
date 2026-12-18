export type {
  MotoCatalogSort,
  ArticleCatalogSort,
  BrandCatalogSort,
  CatalogViewMode,
  CatalogGroupMode,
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
export { DEFAULT_AVAILABILITY, DEFAULT_CATALOG_VIEW } from "./types.js";

export {
  normalizeSearchText,
  parseSearchQuery,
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
export type { FilterMotosOptions } from "./filterMotos.js";

export {
  powertrainValueForMoto,
  powertrainLabel,
  powertrainCardLabel,
  powertrainNormativaTooltip,
  buildMotoCardPowertrainTooltip,
  matchesPowertrain,
  comparePowertrainValues,
  legacyToPowertrain,
  coarsePowertrainValue,
  normalizePowertrainSelection,
} from "./powertrain.js";
export type { PowertrainValue } from "./powertrain.js";

export {
  articlePublicationTime,
  isVisibleArticle,
  companyMatchesArticle,
  motoMatchesArticle,
  dedupeArticles,
  sortArticlesByDateDesc,
} from "./articleLinks.js";

export {
  POPULARITY_HALF_LIFE_YEARS,
  POPULARITY_CONSISTENCY_YEARS,
  POPULARITY_CONSISTENCY_WEIGHT,
  articleRecencyWeight,
  scoreArticlesPopularity,
  buildCatalogPopularityIndex,
  motoPopularityScore,
  flattenMotoPopularity,
} from "./popularity.js";
export type {
  ArticlePopularityBreakdown,
  CatalogPopularityIndex,
} from "./popularity.js";

export {
  buildCatalogIconIndex,
  enrichFacetIcons,
  hydrateMotoCatalogImages,
} from "./catalogIcons.js";
export type { CatalogIconIndex } from "./catalogIcons.js";
export {
  filterArticles,
  makeArticleSnippet,
  suggestArticles,
  highlightMatch,
} from "./filterArticles.js";

export {
  buildMotoFacetOptions,
  buildArticleFacetOptions,
  priceBucketToRange,
  priceRangeToBucket,
} from "./facets.js";

export {
  countMotoFiltersBadge,
  countBrandFiltersBadge,
  countArticleFiltersBadge,
  countTaxonomyFiltersBadge,
} from "./filterBadges.js";

export {
  buildBrandListItems,
  filterBrandListItems,
  buildBrandFacetOptions,
  clearBrandCatalogQuery,
  hasActiveBrandFilters,
} from "./brandCatalog.js";
export type { BrandListItem } from "./brandCatalog.js";

export {
  taxonomyAsMotoQuery,
  filterMotosForTaxonomyNav,
  filterMotoClasses,
  filterMotoTypes,
  buildTaxonomyNavFacets,
  clearTaxonomyNavQuery,
  hasActiveTaxonomyNavFilters,
} from "./taxonomyNav.js";

export {
  taxonomyTypeCrumbLabel,
  buildMotosClassesTrail,
  buildMotosTypesTrail,
  buildMotosByTypeTrail,
  buildMotoDetailTrail,
} from "./taxonomyBreadcrumbs.js";
export type {
  TaxonomyTypeLabelSource,
  MotosTaxonomyTrailCopy,
  MotoDetailTrailOpts,
} from "./taxonomyBreadcrumbs.js";

export {
  buildArticlesIndexTrail,
  buildArticlesByTypeTrail,
  buildArticleDetailTrail,
} from "./articleBreadcrumbs.js";

export { paginateItems } from "./paginateItems.js";

export {
  motoSortOptions,
  brandSortOptions,
  articleSortOptions,
  asMotoSort,
  asBrandSort,
  asArticleSort,
  normalizeMotoSort,
  normalizeBrandSort,
  normalizeArticleSort,
} from "./sortOptions.js";
export type { CatalogSortOption, CatalogSortDirection } from "./sortOptions.js";

export {
  normalizeCatalogView,
  normalizeCatalogGroup,
  isListView,
  gridPropsForView,
  autoFillGridPropsForView,
  entityGridPropsForView,
  motoTypeViewOptions,
  brandIndexViewOptions,
  articleViewOptions,
} from "./viewOptions.js";
export type {
  CatalogViewIconId,
  CatalogViewOption,
  CatalogGridDensity,
  GridPropsForView,
  AutoFillGridPropsForView,
  EntityGridColumnProps,
} from "./viewOptions.js";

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
export type { SearchParamsLike, SearchParamsRecord } from "./searchParams.js";

export {
  ARTICLE_TYPE_SCOPE_ALL,
  articleTypePath,
  buildArticleTypeMenuOptions,
} from "./articleTypeMenu.js";
export type {
  ArticleTypeMenuInput,
  ArticleTypeMenuOption as CatalogArticleTypeMenuOption,
} from "./articleTypeMenu.js";

export type {
  CatalogBrowseSortConfig,
  CatalogBrowseSortOption,
  CatalogBrowseViewConfig,
  CatalogBrowseViewSecondary,
  CatalogViewMode as CatalogBrowseChromeViewMode,
} from "./browseChrome.js";

export { normalizeCatalogBreadcrumbs } from "./breadcrumbs.js";
