import type { Article } from "@moto125/domain-types";

/**
 * Strip article graphs down to fields needed by {@link ArticleMediaCard} /
 * carousel tiles — keeps RSC → client payloads small.
 */
export function slimArticleForCard(article: Article): Article {
  return {
    id: article.id,
    documentId: article.documentId,
    slug: article.slug,
    title: article.title,
    visible: article.visible,
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
    publishedAt: article.publishedAt,
    publicationDate: article.publicationDate,
    coverImage: article.coverImage,
    articleType: article.articleType
      ? {
          id: article.articleType.id,
          documentId: article.articleType.documentId,
          name: article.articleType.name,
          createdAt: article.articleType.createdAt,
          updatedAt: article.articleType.updatedAt,
          publishedAt: article.articleType.publishedAt,
        }
      : null,
  };
}

export function slimArticlesForCards(
  articles: readonly Article[],
): Article[] {
  return articles.map(slimArticleForCard);
}
