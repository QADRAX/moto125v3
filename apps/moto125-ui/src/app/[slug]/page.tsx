import "server-only";

import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import type { ContentCacheRootState } from "@moto125/content-cache-core";
import type { Article } from "@moto125/api-client";
import { selectRelatedArticles } from "@moto125/ui";
import { pickArticleBySlug } from "@/server/selectors";
import { getMirrorState } from "@/server/dataMirror";
import { getThumbnailUrl } from "@/utils/utils";
import { computeArticleDescription } from "@/utils/extractArticleDescription";
import { ArticleJsonLdFromArticle } from "@/components/seo/ArticleJsonLd";
import ArticleDetailClient from "@/components/article/ArticleDetailClient";
import {
  parseSlugCsv,
  viewedCookieNameToday,
} from "@/utils/viewedArticles";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const state = await getMirrorState();
  const article = pickArticleBySlug(state, params.slug);
  if (!article) return { title: "Artículo no encontrado" };
  const description = computeArticleDescription(article, { maxLength: 700 });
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
  const cookieName = viewedCookieNameToday();
  const raw = (await cookies()).get(cookieName)?.value;
  const viewed = parseSlugCsv(raw);
  const pool = allArticles.filter((a) => !viewed.has(a.slug));
  const relatedArticles = selectRelatedArticles(pool, article, 14, 28);

  return (
    <>
      <ArticleJsonLdFromArticle article={article} />
      <ArticleDetailClient
        article={article}
        relatedArticles={relatedArticles}
      />
    </>
  );
}
