import "server-only";

import { cache } from "react";
import { notFound } from "next/navigation";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Article } from "@moto125/api-client";
import {
  buildArticleWatchDockData,
  ARTICLE_DESCRIPTION_MAX_LENGTH,
  computeArticleDescription,
  esMessages,
} from "@moto125/ui";
import { pickArticleBySlug } from "@/server/selectors";
import { getMirrorState } from "@/server/dataMirror";
import { projectArticlesForListCard } from "@/server/projectArticleCard";
import { projectArticleForDetailClient } from "@/server/projectArticleDetail";
import {
  getArticleRelationIndex,
  selectRelatedFromIndex,
} from "@/server/articleRelationIndex";
import { getThumbnailUrl, mediaUrl } from "@/utils/utils";
import ArticleJsonLd from "@/components/seo/ArticleJsonLd";
import ArticleDetailClient from "@/components/article/ArticleDetailClient";

const descriptionFor = cache((article: Article, maxLength: number) =>
  computeArticleDescription(article, { maxLength }),
);

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const state = await getMirrorState();
  const article = pickArticleBySlug(state, params.slug);
  if (!article) return { title: "Artículo no encontrado" };
  const description = descriptionFor(article, ARTICLE_DESCRIPTION_MAX_LENGTH);
  const title = article.title || article.slug;
  const cover = getThumbnailUrl(article.coverImage);

  return {
    title,
    description,
    openGraph: {
      type: "article",
      title,
      description,
      images: cover ? [{ url: cover }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: cover ? [cover] : undefined,
    },
    alternates: { canonical: "/" + params.slug },
  };
}

export default async function ArticlePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const state: ContentCacheRootState = await getMirrorState();
  const article = pickArticleBySlug(state, params.slug);
  if (!article) notFound();

  const allArticles = (state.data.articles ?? []) as Article[];
  const index = getArticleRelationIndex(allArticles);

  const relatedArticles = projectArticlesForListCard(
    selectRelatedFromIndex(index, article, 6, 8),
  );

  const watchDock = buildArticleWatchDockData({
    article,
    labels: {
      brandFicha: esMessages.article.watchBrandFicha,
      brandArticles: esMessages.article.watchBrandArticles,
      motoFicha: esMessages.article.watchMotoFicha,
      motoArticles: esMessages.article.watchMotoArticles,
    },
  });

  const cfg = state.data?.config;
  const base = (cfg?.canonicalUrl ?? process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(
    /\/$/,
    "",
  );
  const title = article.title || article.slug;
  const description =
    descriptionFor(article, 170) ?? article.authorText ?? undefined;

  return (
    <>
      <ArticleJsonLd
        url={base ? `${base}/${article.slug}` : `/${article.slug}`}
        title={title}
        description={description}
        image={
          article.coverImage?.url ? mediaUrl(article.coverImage.url) : undefined
        }
        datePublished={
          article.publicationDate ||
          article.publishedAt ||
          article.createdAt ||
          undefined
        }
        dateModified={article.updatedAt || undefined}
        authorName={article.authorAction || undefined}
        publisherName={cfg?.siteName ?? undefined}
        publisherLogo={cfg?.logo?.url ? mediaUrl(cfg.logo.url) : undefined}
        section={article.articleType?.name || undefined}
        keywords={(article.tags ?? [])
          .map((t) => t.Value)
          .filter((v): v is string => Boolean(v))}
      />
      <ArticleDetailClient
        article={projectArticleForDetailClient(article)}
        relatedArticles={relatedArticles}
        watchDock={watchDock}
      />
    </>
  );
}
