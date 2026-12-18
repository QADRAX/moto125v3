export {
  MEDIA_PRELOAD_ROOT_MARGIN,
  MEDIA_REVEAL_MIN_MS,
  MEDIA_REVEAL_DURATION_MS,
  MEDIA_REVEAL_EASE_OUT,
  MEDIA_REVEAL_EASE_IN,
  MEDIA_BOX_FALLBACK_MAX_WIDTH,
  prefersReducedMotion,
  provisionalMediaBox,
  computeMediaDisplaySize,
  mediaBoxEquals,
  getMediaCrossfadeStyle,
  getMediaRevealStyle,
  getMediaBoxStyle,
  sleep,
  scheduleAfterPaint,
  preloadImage,
  prepareMediaReveal,
} from "./utils/mediaReveal.js";
export type {
  PrepareMediaRevealOptions,
  MediaBoxSize,
  MediaRevealStyle,
  MediaBoxStyle,
} from "./utils/mediaReveal.js";
export { useMediaBoxReveal } from "./utils/useMediaBoxReveal.js";
export type {
  UseMediaBoxRevealOptions,
  UseMediaBoxRevealResult,
} from "./utils/useMediaBoxReveal.js";

export { cn } from "./utils/cn.js";
export { sxToClassName } from "./utils/sx.js";
export type { Sx } from "./utils/sx.js";
export { mediaUrl } from "./utils/mediaUrl.js";
export { isExternalUrl } from "./utils/isExternalUrl.js";
export { formatMotoPrice } from "./utils/formatMotoPrice.js";
export { slugify } from "./utils/slugify.js";
export { normalizeYouTube } from "./utils/normalizeYouTube.js";
export type { NormalizedYouTube } from "./utils/normalizeYouTube.js";
export { isolateMarkdownBlockImages } from "./utils/isolateMarkdownBlockImages.js";
export { createMarkdownComponents } from "./utils/createMarkdownComponents.js";

export {
  normalizeSearchText,
  parseSearchQuery,
  catalogSlug,
  parseCsvParam,
  joinCsvParam,
  parseOptionalInt,
  filterMotos,
  findMotoGenerations,
  findRelatedByType,
  findRelatedByBrand,
  isCombustionEngine,
  resolveQueryPowertrain,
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
  articlePublicationTime,
  isVisibleArticle,
  companyMatchesArticle,
  motoMatchesArticle,
  dedupeArticles,
  sortArticlesByDateDesc,
  articleRecencyWeight,
  scoreArticlesPopularity,
  buildCatalogPopularityIndex,
  motoPopularityScore,
  flattenMotoPopularity,
  POPULARITY_HALF_LIFE_YEARS,
  POPULARITY_CONSISTENCY_YEARS,
  POPULARITY_CONSISTENCY_WEIGHT,
  buildCatalogIconIndex,
  enrichFacetIcons,
  hydrateMotoCatalogImages,
  filterArticles,
  makeArticleSnippet,
  suggestArticles,
  highlightMatch,
  buildMotoFacetOptions,
  buildArticleFacetOptions,
  priceBucketToRange,
  priceRangeToBucket,
  buildBrandListItems,
  filterBrandListItems,
  buildBrandFacetOptions,
  clearBrandCatalogQuery,
  hasActiveBrandFilters,
  filterMotosForTaxonomyNav,
  filterMotoClasses,
  filterMotoTypes,
  buildTaxonomyNavFacets,
  clearTaxonomyNavQuery,
  hasActiveTaxonomyNavFilters,
  taxonomyTypeCrumbLabel,
  buildMotosClassesTrail,
  buildMotosTypesTrail,
  buildMotosByTypeTrail,
  buildMotoDetailTrail,
  buildArticlesIndexTrail,
  buildArticlesByTypeTrail,
  buildArticleDetailTrail,
  paginateItems,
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
  ARTICLE_TYPE_SCOPE_ALL,
  articleTypePath,
  buildArticleTypeMenuOptions,
  normalizeCatalogView,
  normalizeCatalogGroup,
  isListView,
  gridPropsForView,
  autoFillGridPropsForView,
  entityGridPropsForView,
  motoTypeViewOptions,
  brandIndexViewOptions,
  articleViewOptions,
  DEFAULT_CATALOG_VIEW,
} from "./utils/catalog/index.js";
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
  BrandListItem,
  CatalogIconIndex,
  SearchTab,
  SearchParamsLike,
  SearchParamsRecord,
  MotoAvailability,
  FilterMotosOptions,
  ArticlePopularityBreakdown,
  CatalogPopularityIndex,
  CatalogViewMode,
  CatalogGroupMode,
  CatalogViewOption,
  CatalogViewIconId,
  CatalogGridDensity,
  GridPropsForView,
  AutoFillGridPropsForView,
  EntityGridColumnProps,
  CatalogArticleTypeMenuOption,
  ArticleTypeMenuInput,
} from "./utils/catalog/index.js";
export type { PolymorphicProps, OverrideProps } from "./types/polymorphic.js";
export type { TypographyOwnProps } from "./types/typography.js";
export type { ControlOwnProps } from "./types/control.js";
export type {
  SlotMap,
  PropsOfSlot,
  SlotComponentOf,
  SlotPropsOf,
  SlotableComponentProps as CreateSlotsAndSlotProps,
} from "./types/slots.js";
export { mergeSlotProps, mergeRootSlotProps } from "./types/slots.js";
export { resolveSlots, useSlots } from "./types/useSlots.js";
export type {
  SlotStyleConfig,
  ResolvedSlot,
  ResolvedSlots,
  UseSlotsOptions,
} from "./types/useSlots.js";

export { esMessages, formatMessage, mergeMessages } from "./messages/index.js";
export type { DeepPartial, UiMessages } from "./messages/index.js";

export {
  UiProvider,
  useUi,
  useUiMessages,
} from "./contexts/UiProvider/index.js";
export type {
  UiLinkProps,
  UiContextValue,
  UiProviderProps,
  UiNavigate,
} from "./contexts/UiProvider/index.js";

export * from "./components/shared/index.js";
export * from "./components/moto125/index.js";
export * from "./moto125/index.js";
