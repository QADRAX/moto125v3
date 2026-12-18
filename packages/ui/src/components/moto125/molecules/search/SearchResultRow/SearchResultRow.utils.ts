import type { Article } from "@moto125/domain-types";
import { formatRelatedArticleDate } from "../../article/RelatedArticleRow/RelatedArticleRow.utils.js";

/** "Pruebas · 4 de diciembre de 2026" (skips what is missing). */
export function articleMetaLabel(article: Article): string {
  return [
    article.articleType?.name?.trim(),
    formatRelatedArticleDate(
      article.publicationDate || article.publishedAt || article.createdAt,
    ),
  ]
    .filter(Boolean)
    .join(" · ");
}
