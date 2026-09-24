import type { Moto, MotoType } from "@moto125/domain-types";
import type {
  MotoCatalogQuery,
  MotoFacetOptions,
} from "../../../../../utils/catalog/types.js";

export type BrandMotoSectionsOwnProps = {
  motos?: Moto[] | null;
  motoTypes?: MotoType[] | null;
  title?: string;
  /** Default active-only for internal filter state. */
  defaultActiveOnly?: boolean;
  /** Show catalog filter bar (default true). */
  enableFilters?: boolean;
  /** Controlled / URL mode */
  pathname?: string;
  query?: MotoCatalogQuery;
  facets?: MotoFacetOptions;
  onQueryChange?: (query: MotoCatalogQuery) => void;
};

export type BrandMotoSectionsProps = BrandMotoSectionsOwnProps;
