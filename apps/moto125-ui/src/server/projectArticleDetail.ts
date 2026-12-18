import "server-only";

import type { Article, ArticleContentBlock } from "@moto125/api-client";

function slimFile<T extends { formats?: unknown } | null | undefined>(
  file: T,
): T {
  if (!file || typeof file !== "object") return file;
  if (!("formats" in file) || file.formats == null) return file;
  const { formats: _formats, ...rest } = file as T & { formats?: unknown };
  return rest as T;
}

function slimContentBlock(block: ArticleContentBlock): ArticleContentBlock {
  if (block.__component !== "article-content.image-grid-content") return block;
  const raw = (block as { images?: unknown }).images;
  if (!Array.isArray(raw)) return block;
  return {
    ...block,
    images: raw.map((img) => slimFile(img as { formats?: unknown })),
  };
}

/**
 * Article payload for the detail client boundary.
 * Drops related entity graphs + image `formats` so RSC serialization stays small.
 */
export function projectArticleForDetailClient(article: Article): Article {
  return {
    id: article.id,
    documentId: article.documentId,
    slug: article.slug,
    title: article.title,
    publicationDate: article.publicationDate,
    visible: article.visible,
    authorPhotos: article.authorPhotos,
    authorAction: article.authorAction,
    authorText: article.authorText,
    youtubeLink: article.youtubeLink,
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
    publishedAt: article.publishedAt,
    tags: article.tags,
    coverImage: slimFile(article.coverImage) as Article["coverImage"],
    articleType: article.articleType
      ? {
          id: article.articleType.id,
          documentId: article.articleType.documentId,
          name: article.articleType.name,
          createdAt: article.articleType.createdAt,
          updatedAt: article.articleType.updatedAt,
          publishedAt: article.articleType.publishedAt,
        }
      : article.articleType,
    content: (article.content ?? []).map(slimContentBlock),
    relatedMotos: undefined,
    relatedCompanies: undefined,
  };
}
