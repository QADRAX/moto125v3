import type { Moto, MotoClass, MotoType } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type {
  TaxonomyNavFacetOptions,
  TaxonomyNavQuery,
} from "../../../../../utils/catalog/types.js";

type MotosTaxonomyViewBase = {
  motos?: Moto[];
  counts?: Record<string, number>;
  /** Precomputed facets for URL-controlled SSR (avoids client re-scan). */
  facets?: TaxonomyNavFacetOptions;
  breadcrumbs?: BreadcrumbItem[];
  title?: string;
  enableFilters?: boolean;
  query?: TaxonomyNavQuery;
  pathname?: string;
  onQueryChange?: (query: TaxonomyNavQuery) => void;
};

export type MotosTaxonomyViewClassProps = MotosTaxonomyViewBase & {
  variant: "class";
  motoClasses: MotoClass[];
  motoTypes?: never;
  classSlug?: never;
};

export type MotosTaxonomyViewTypeProps = MotosTaxonomyViewBase & {
  variant: "type";
  motoTypes: MotoType[];
  /** Preferred class slug for type hrefs. */
  classSlug?: string;
  title: string;
  motoClasses?: never;
};

export type MotosTaxonomyViewProps =
  | MotosTaxonomyViewClassProps
  | MotosTaxonomyViewTypeProps;
