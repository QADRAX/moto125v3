import type {
  ArticleCatalogQuery,
  ArticleFacetOptions,
} from "../../../../../utils/catalog/types.js";

/** moto id → brand id, used to drop motos whose brand was deselected. */
export function motoBrandIndex(
  facets: ArticleFacetOptions,
): Map<string, string | undefined> {
  return new Map(facets.motos.map((o) => [o.value, o.meta] as const));
}

/**
 * Merge a patch; changing `marcas` prunes `motos` to the selected brands
 * (or clears them when no brand is left).
 */
export function patchArticleQuery(
  query: ArticleCatalogQuery,
  patch: Partial<ArticleCatalogQuery>,
  motoBrandById: Map<string, string | undefined>,
): ArticleCatalogQuery {
  const next: ArticleCatalogQuery = { ...query, ...patch };
  if ("marcas" in patch) {
    if (!next.marcas?.length) {
      next.motos = undefined;
    } else if (next.motos?.length) {
      const kept = next.motos.filter((id) => {
        const brand = motoBrandById.get(id);
        return brand != null && next.marcas!.includes(brand);
      });
      next.motos = kept.length ? kept : undefined;
    }
  }
  return next;
}
