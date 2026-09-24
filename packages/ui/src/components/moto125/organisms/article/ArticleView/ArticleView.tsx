"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { ArticlePageHero } from "../../../molecules/article/ArticlePageHero/ArticlePageHero.js";
import { ArticleContent } from "../ArticleContent/ArticleContent.js";
import { ArticleFooter } from "../../../molecules/article/ArticleFooter/ArticleFooter.js";
import { RelatedArticlesCarousel } from "../RelatedArticlesCarousel/RelatedArticlesCarousel.js";
import { cn } from "../../../../../utils/cn.js";
import type { ArticleViewProps } from "./ArticleView.type.js";

/**
 * Article detail page: hero, content blocks, tag footer, and related carousel.
 */
export function ArticleView({
  article,
  relatedArticles = [],
  className,
}: ArticleViewProps) {
  return (
    <Box className={cn(className)}>
      <ArticlePageHero article={article} />
      <Container>
        <ArticleContent
          blocks={article.content}
          youtubeLink={article.youtubeLink}
          youtubeTitle={article.title ?? article.slug}
          motos={article.relatedMotos}
          companies={article.relatedCompanies}
        />
        <ArticleFooter article={article} />
      </Container>
      <RelatedArticlesCarousel articles={relatedArticles} />
    </Box>
  );
}
