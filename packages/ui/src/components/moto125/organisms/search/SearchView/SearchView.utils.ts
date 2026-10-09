import type { SearchTab } from "../../../../../utils/catalog/types.js";
import { catalogHref } from "../../../../../utils/catalog/searchParams.js";

export function searchTabHref(
  formAction: string,
  q: string,
  tab: SearchTab,
  extra?: Record<string, string | undefined>,
): string {
  return catalogHref(formAction, {
    q: q || undefined,
    tab: tab === "articulos" ? undefined : tab,
    ...extra,
  });
}
