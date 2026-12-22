import "server-only";

import type {
  Article,
  ArticleContentBlock,
  Company,
  Moto,
} from "@moto125/api-client";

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

/** What the brand block at the end of the article shows. */
function slimCompany(company: Company): Company {
  const { id, documentId, name, active, createdAt, updatedAt } = company;
  return {
    id,
    documentId,
    name,
    active,
    createdAt,
    updatedAt,
    image: slimFile(company.image),
  };
}

/** What the moto block shows: the specs only when there is a single moto. */
function slimMoto(moto: Moto, withSpecs: boolean): Moto {
  return {
    id: moto.id,
    documentId: moto.documentId,
    moto125Id: moto.moto125Id,
    modelName: moto.modelName,
    fullName: moto.fullName,
    year: moto.year,
    priece: moto.priece,
    active: moto.active,
    normativa: moto.normativa,
    createdAt: moto.createdAt,
    updatedAt: moto.updatedAt,
    images: moto.images?.slice(0, 1).map(slimFile),
    company: moto.company
      ? { ...slimCompany(moto.company), image: undefined }
      : moto.company,
    fichaTecnica: withSpecs ? moto.fichaTecnica : undefined,
  };
}

/**
 * Article payload for the detail client boundary.
 * Trims related entities + image `formats` so RSC serialization stays small.
 */
export function projectArticleForDetailClient(article: Article): Article {
  const motos = (article.relatedMotos ?? []).filter(Boolean);
  const companies = (article.relatedCompanies ?? []).filter(Boolean);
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
    relatedMotos: motos.map((moto) => slimMoto(moto, motos.length === 1)),
    relatedCompanies: companies.map(slimCompany),
  };
}
