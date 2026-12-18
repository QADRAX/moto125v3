"use client";

import { ArticleView, type ArticleViewProps } from "@moto125/ui";
import MarkArticleAsViewed from "@/components/article/MarkArticleAsViewed";
import { articleTrackingMarkdownComponents } from "@/components/markdown/articleTrackingMarkdown";

export type ArticleDetailClientProps = {
  article: ArticleViewProps["article"];
  relatedArticles: NonNullable<ArticleViewProps["relatedArticles"]>;
  watchDock?: ArticleViewProps["watchDock"];
};

export default function ArticleDetailClient({
  article,
  relatedArticles,
  watchDock,
}: ArticleDetailClientProps) {
  return (
    <>
      <MarkArticleAsViewed slug={article.slug} />
      <ArticleView
        article={article}
        relatedArticles={relatedArticles}
        watchDock={watchDock}
        markdownComponents={articleTrackingMarkdownComponents}
      />
    </>
  );
}
