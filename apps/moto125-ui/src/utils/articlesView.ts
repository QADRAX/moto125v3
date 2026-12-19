import type { CatalogViewMode } from "@moto125/ui";

export const ARTICLES_VIEW_COOKIE = "articles-view";
const ONE_YEAR_SECONDS = 365 * 24 * 60 * 60;

export function parseArticlesView(
  value: string | undefined,
): CatalogViewMode | undefined {
  return value === "list" || value === "grid" ? value : undefined;
}

/** Remember the reader's choice (browser only). */
export function rememberArticlesView(view: CatalogViewMode): void {
  document.cookie = `${ARTICLES_VIEW_COOKIE}=${view}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
}
