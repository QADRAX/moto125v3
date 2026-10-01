import "server-only";

import type { ContentCacheRootState } from "@moto125/content-cache-core";
import { catalogSlug, type ArticleTypeMenuOption } from "@moto125/ui";
import { toUpperCamelCase } from "@/utils/utils";

/** Sorted article-type options for the browse scope menu (no “all” entry). */
export function listArticleTypeOptions(
  state: ContentCacheRootState,
): ArticleTypeMenuOption[] {
  const types = state?.data?.taxonomies?.articleTypes ?? [];
  return types
    .filter((t) => Boolean(t?.name))
    .slice()
    .sort((a, b) =>
      (a.name ?? "").localeCompare(b.name ?? "", "es", { sensitivity: "base" }),
    )
    .map((t) => {
      const name = t.name ?? "";
      return {
        value: catalogSlug(name),
        label: toUpperCamelCase(name),
      };
    })
    .filter((o) => Boolean(o.value));
}
