import "server-only";

import type { Article } from "@moto125/api-client";

/**
 * Strip heavy hydrate fields (content blocks, deep relations) before the
 * client boundary. List/search cards only need slug, title, cover, type, dates.
 */
export function projectArticleForListCard(article: Article): Article {
  return {
    id: article.id,
    documentId: article.documentId,
    slug: article.slug,
    title: article.title,
    publicationDate: article.publicationDate,
    publishedAt: article.publishedAt,
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
    visible: article.visible,
    coverImage: article.coverImage
      ? {
          id: article.coverImage.id,
          documentId: article.coverImage.documentId,
          url: article.coverImage.url,
          alternativeText: article.coverImage.alternativeText,
          width: article.coverImage.width,
          height: article.coverImage.height,
          mime: article.coverImage.mime,
          name: article.coverImage.name,
        }
      : (article.coverImage ?? null),
    articleType: article.articleType
      ? {
          id: article.articleType.id,
          documentId: article.articleType.documentId,
          name: article.articleType.name,
        }
      : (article.articleType ?? null),
    content: [],
    relatedMotos: [],
    relatedCompanies: [],
    tags: [],
  } as Article;
}

export function projectArticlesForListCard(
  articles: readonly Article[],
): Article[] {
  return articles.map(projectArticleForListCard);
}
