import type {
  MotoEngineType,
  MotoNormativa,
} from "@moto125/domain-types";
import type { MotoAvailability } from "./availability.js";
import { DEFAULT_AVAILABILITY } from "./availability.js";

/** Sort modes for moto catalog lists. `default` = popularidad por artículos. */
export type MotoCatalogSort =
  | "default"
  | "name"
  | "name-asc"
  | "name-desc"
  | "year-desc"
  | "year-asc";

/** Sort modes for article catalog lists. */
export type ArticleCatalogSort =
  | "date-desc"
  | "date-asc"
  | "title"
  | "title-asc"
  | "title-desc";

/** Sort modes for brand index. `default` = popularidad por artículos. */
export type BrandCatalogSort =
  | "default"
  | "name"
  | "name-asc"
  | "name-desc";

/**
 * Catalog list presentation.
 * - `list` — dense rows
 * - `grid-2` / `grid-3` / `grid-4` — responsive column density
 * - legacy `grid` normalizes to `grid-3`
 */
export type CatalogViewMode = "list" | "grid-2" | "grid-3" | "grid-4" | "grid";

/** Default grid density (1 / sm:2 / lg:3). */
export const DEFAULT_CATALOG_VIEW: Exclude<CatalogViewMode, "grid"> =
  "grid-3";

/** Brand moto grouping. Absent = flat list (default). */
export type CatalogGroupMode = "type";

/**
 * Parsed moto catalog filters (URL / UI state).
 * Context (fixed brand or type) is applied by the caller before filtering.
 */
export type MotoCatalogQuery = {
  /**
   * @deprecated Prefer `includeActive` / `includeHistorical`.
   * When set without the new fields, mapped via availabilityFromActiveOnly.
   */
  activeOnly?: boolean;
  includeActive?: boolean;
  includeHistorical?: boolean;
  q?: string;
  /** Company name slugs. */
  marcas?: string[];
  /** MotoType name slugs. */
  tipos?: string[];
  /** MotoClass name slugs. */
  clases?: string[];
  normativa?: MotoNormativa[];
  engineType?: MotoEngineType[];
  /**
   * Combined motor+normativa facet.
   * Values: `combustion:Euro 5`, `electrico`, `hibrido`, …
   */
  powertrain?: string[];
  yearMin?: number;
  yearMax?: number;
  priceMin?: number;
  priceMax?: number;
  sort?: MotoCatalogSort;
  view?: CatalogViewMode;
  /** Brand detail: group motos by type (`type`) or flat (absent). */
  group?: CatalogGroupMode;
};

export type ArticleCatalogQuery = {
  q?: string;
  tipos?: string[];
  marcas?: string[];
  motos?: string[];
  /** @deprecated Tag filters removed from UI; ignored if present in URLs. */
  tags?: string[];
  sort?: ArticleCatalogSort;
  view?: CatalogViewMode;
};

/** Brand index filters. */
export type BrandCatalogQuery = {
  q?: string;
  /** Default true — brands with ≥1 active moto. */
  withActiveMotos?: boolean;
  /** Default false — also include brands that have historical motos. */
  includeHistorical?: boolean;
  tipos?: string[];
  clases?: string[];
  /** Combined motor+normativa (same values as moto powertrain). */
  powertrain?: string[];
  /** @deprecated Prefer `powertrain`. */
  engineType?: MotoEngineType[];
  sort?: BrandCatalogSort;
  view?: CatalogViewMode;
};

/** Taxonomy (class/type) navigation filters. */
export type TaxonomyNavQuery = {
  q?: string;
  includeActive?: boolean;
  includeHistorical?: boolean;
  marcas?: string[];
  /** Combined motor+normativa. */
  powertrain?: string[];
  /** @deprecated Prefer `powertrain`. */
  engineType?: MotoEngineType[];
  /** @deprecated Prefer `powertrain`. */
  normativa?: MotoNormativa[];
  view?: CatalogViewMode;
};

export type FacetOption = {
  value: string;
  label: string;
  count: number;
  iconUrl?: string;
  meta?: string;
};

export type MotoFacetOptions = {
  marcas: FacetOption[];
  tipos: FacetOption[];
  clases: FacetOption[];
  /** Combined Combustión / Eléctrico / Híbrido (coarse). */
  powertrain: FacetOption[];
  /** @deprecated Prefer `powertrain`. */
  normativa: FacetOption[];
  /** @deprecated Prefer `powertrain`. */
  engineType: FacetOption[];
  years: FacetOption[];
  prices: FacetOption[];
  activeCount: number;
  inactiveCount: number;
  resultCount: number;
};

export type ArticleFacetOptions = {
  tipos: FacetOption[];
  marcas: FacetOption[];
  /** Nested under selected marcas (empty when no marca filter). */
  motos: FacetOption[];
  /** @deprecated Always empty; tag facets removed. */
  tags: FacetOption[];
  resultCount: number;
};

export type BrandFacetOptions = {
  tipos: FacetOption[];
  clases: FacetOption[];
  powertrain: FacetOption[];
  /** @deprecated Prefer `powertrain`. */
  engineType: FacetOption[];
  resultCount: number;
  /** Brands with only historical (no active) motos — drives the discontinued toggle. */
  historicalOnlyCount: number;
};

export type TaxonomyNavFacetOptions = {
  marcas: FacetOption[];
  powertrain: FacetOption[];
  /** @deprecated Prefer `powertrain`. */
  engineType: FacetOption[];
  /** @deprecated Prefer `powertrain`. */
  normativa: FacetOption[];
  resultCount: number;
};

export type SearchTab = "articulos" | "motos" | "marcas";

export type { MotoAvailability };
export { DEFAULT_AVAILABILITY };
