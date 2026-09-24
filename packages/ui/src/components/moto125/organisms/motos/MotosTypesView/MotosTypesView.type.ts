import type { Moto, MotoType } from "@moto125/domain-types";
import type { BreadcrumbItem } from "../../../../generic/molecules/navigation/Breadcrumbs/Breadcrumbs.type.js";
import type { TaxonomyNavQuery } from "../../../../../utils/catalog/types.js";

export type MotosTypesViewOwnProps = {
  title: string;
  motoTypes: MotoType[];
  /** Full moto universe — enables interactive nav filters. */
  motos?: Moto[];
  counts?: Record<string, number>;
  breadcrumbs?: BreadcrumbItem[];
  enableFilters?: boolean;
  query?: TaxonomyNavQuery;
  pathname?: string;
  onQueryChange?: (query: TaxonomyNavQuery) => void;
  /** Preferred class slug for type hrefs (avoids deriving from title). */
  classSlug?: string;
};

export type MotosTypesViewProps = MotosTypesViewOwnProps;
