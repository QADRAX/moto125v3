import type { Article, Company, Moto } from "@moto125/domain-types";
import type { MediaCardItem } from "../../components/moto125/molecules/media/MediaCard/MediaCard.type.js";
import { slugify } from "../../utils/slugify.js";

function mediaUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return url;
}

export function mapArticleToMediaCardItem(
  article: Article,
  _options?: { emphasis?: boolean },
): MediaCardItem {
  const date = article.publicationDate ?? article.publishedAt ?? null;
  return {
    href: `/${article.slug}`,
    title: article.title ?? article.slug,
    imageUrl: mediaUrl(article.coverImage?.url),
    imageAlt: article.coverImage?.alternativeText ?? article.title ?? undefined,
    meta: date
      ? new Date(date).toLocaleDateString("es-ES", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : undefined,
    badgeLabel: undefined,
  };
}

export function mapArticleToFeaturedItem(article: Article) {
  const date = article.publicationDate ?? article.publishedAt ?? null;
  return {
    href: `/${article.slug}`,
    title: article.title ?? article.slug,
    imageUrl: mediaUrl(article.coverImage?.url),
    imageAlt: article.coverImage?.alternativeText ?? article.title ?? undefined,
    meta: date
      ? new Date(date).toLocaleDateString("es-ES", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : undefined,
    badgeLabel: article.articleType?.name ?? undefined,
  };
}

export function mapMotoToMediaCardItem(moto: Moto): MediaCardItem {
  const image = moto.images?.[0];
  const normativa =
    moto.normativa === "Euro 5plus"
      ? "Euro 5+"
      : (moto.normativa ?? undefined);
  return {
    href: `/moto/${moto.moto125Id}`,
    title: moto.fullName ?? moto.modelName,
    imageUrl: mediaUrl(image?.url),
    imageAlt: image?.alternativeText ?? moto.modelName,
    meta:
      [moto.company?.name, normativa].filter(Boolean).join(" · ") || undefined,
    badgeLabel: moto.active ? "En tiendas" : undefined,
  };
}

export function mapCompanyToMediaCardItem(company: Company): MediaCardItem {
  return {
    href: `/marcas/${slugify(company.name)}`,
    title: company.name,
    imageUrl: mediaUrl(company.image?.url),
    imageAlt: company.image?.alternativeText ?? company.name,
    meta: company.description ?? undefined,
  };
}
