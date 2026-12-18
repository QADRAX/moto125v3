import type { UiMessages } from "../../../../../messages/types.js";
import type { MenuSubmenuLabels } from "../../../../shared/molecules/navigation/MenuSubmenu/MenuSubmenu.type.js";

/** Copy shared by every facet `MenuSubmenu` in catalog filter bars. */
export function catalogFacetLabels(m: UiMessages): MenuSubmenuLabels {
  return {
    searchPlaceholder: m.catalog.facetSearchPlaceholder,
    searchEmpty: m.catalog.facetSearchEmpty,
    selectedCount: m.catalog.selectedCount,
    back: m.common.close,
  };
}

/** Multi-select facet change → selected values, or `undefined` for a single value. */
export function multiValue(
  vals: string | string[] | undefined,
): string[] | undefined {
  return Array.isArray(vals) ? vals : undefined;
}

/** Drop the free-text `q` param: the hidden form only carries facets. */
export function hiddenFacetFields(
  serialized: Record<string, string | undefined>,
  extra?: Record<string, string | undefined>,
): Record<string, string | undefined> {
  const { q: _q, ...facets } = serialized;
  return { ...facets, ...extra };
}
