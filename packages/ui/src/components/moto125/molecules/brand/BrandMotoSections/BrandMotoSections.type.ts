import type { Moto, MotoType } from "@moto125/domain-types";
import type {
  CatalogViewMode,
  MotoCatalogQuery,
  MotoFacetOptions,
} from "../../../../../utils/catalog/types.js";

export type BrandMotoSectionsOwnProps = {
  motos?: Moto[] | null;
  motoTypes?: MotoType[] | null;
  title?: string;
  /** Default active-only for internal filter state. */
  defaultActiveOnly?: boolean;
  /** Show catalog filter bar (default true). Ignored when `embedded`. */
  enableFilters?: boolean;
  /**
   * When true, omit section chrome header + filters (parent CatalogBrowseLayout
   * owns them).
   */
  embedded?: boolean;
  viewMode?: CatalogViewMode;
  /** When true, section headers by moto type (default flat). */
  groupByType?: boolean;
  /** Controlled / URL mode */
  pathname?: string;
  query?: MotoCatalogQuery;
  facets?: MotoFacetOptions;
  onQueryChange?: (query: MotoCatalogQuery) => void;
  /** Flat popularidad scores (`documentId` / `moto125Id`). */
  popularityByMotoId?: Record<string, number>;
};

export type BrandMotoSectionsProps = BrandMotoSectionsOwnProps;
