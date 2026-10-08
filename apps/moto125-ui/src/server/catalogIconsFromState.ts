import "server-only";

import type { ContentCacheRootState } from "@moto125/content-cache-core";
import {
  buildCatalogIconIndex,
  type CatalogIconIndex,
} from "@moto125/ui";

/** Facet icon URLs from taxonomy / company catalogs (mirror nested media is thin). */
export function catalogIconsFromState(
  state: ContentCacheRootState,
): CatalogIconIndex {
  return buildCatalogIconIndex({
    companies: state.data?.companies,
    motoTypes: state.data?.taxonomies?.motoTypes,
    motoClasses: state.data?.taxonomies?.motoClasses,
  });
}
