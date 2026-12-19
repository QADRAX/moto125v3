import "server-only";
import { cookies } from "next/headers";
import {
  makeArticleSnippet,
  type ArticleCatalogQuery,
  type CatalogViewMode,
} from "@moto125/ui";
import type { Article } from "@moto125/api-client";
import { ARTICLES_VIEW_COOKIE, parseArticlesView } from "@/utils/articlesView";

/** The URL wins; otherwise the view chosen on an earlier visit. */
export async function resolveArticlesView(
  query: ArticleCatalogQuery,
): Promise<CatalogViewMode | undefined> {
  if (query.view) return query.view;
  return parseArticlesView((await cookies()).get(ARTICLES_VIEW_COOKIE)?.value);
}

/** Opening lines of each article, only for the list view. */
export function articleExcerpts(
  articles: readonly Article[],
  view: CatalogViewMode | undefined,
): Record<string, string> | undefined {
  if (view !== "list") return undefined;
  return Object.fromEntries(
    articles
      .filter((article) => article.content?.length)
      .map((article) => [
        article.documentId,
        // Intros that open with a link list can start with a loose comma.
        makeArticleSnippet(article, "").replace(/^[\s,.;:·-]+/, ""),
      ]),
  );
}
