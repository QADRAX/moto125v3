import type { Moto, MotoClass } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type {
  TaxonomyNavFacetOptions,
  TaxonomyNavQuery,
} from "../../../../../utils/catalog/types.js";

export type MotosClassesViewOwnProps = {
  motoClasses: MotoClass[];
  /** Full moto universe — enables interactive nav filters. */
  motos?: Moto[];
  /** Count keyed by `documentId` (fallback when motos not provided). */
  counts?: Record<string, number>;
  /** Precomputed facets for URL-controlled SSR. */
  facets?: TaxonomyNavFacetOptions;
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  enableFilters?: boolean;
  /** URL-controlled filters (from `parseMotoCatalogSearchParams` mapped to taxonomy). */
  query?: TaxonomyNavQuery;
  pathname?: string;
  onQueryChange?: (query: TaxonomyNavQuery) => void;
};

export type MotosClassesViewProps = MotosClassesViewOwnProps;
