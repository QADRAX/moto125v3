import "server-only";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import { buildCatalogLinks, type CatalogLinks } from "@moto125/ui";

/** Reading every article once per mirror refresh is enough. */
const byArticles = new WeakMap<object, CatalogLinks>();

/** The tests the catalog cards link to. */
export function getCatalogLinks(state: ContentCacheRootState): CatalogLinks {
  const articles = state.data.articles ?? [];
  let links = byArticles.get(articles);
  if (!links) {
    links = buildCatalogLinks(articles);
    byArticles.set(articles, links);
  }
  return links;
}
