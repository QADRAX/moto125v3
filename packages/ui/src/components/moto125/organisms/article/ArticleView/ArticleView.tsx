"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { ArticlePageHero } from "../../../molecules/article/ArticlePageHero/ArticlePageHero.js";
import { ArticleContent } from "../ArticleContent/ArticleContent.js";
import { ArticleFooter } from "../../../molecules/article/ArticleFooter/ArticleFooter.js";
import { RelatedArticlesCarousel } from "../RelatedArticlesCarousel/RelatedArticlesCarousel.js";
import type { ArticleViewProps } from "./ArticleView.type.js";

/**
 * Article detail page: browse trail + hero, content blocks, tag footer, related carousel.
 */
export function ArticleView({
  article,
  relatedArticles = [],
  markdownComponents,
  breadcrumbs,
}: ArticleViewProps) {
  const title = article.title ?? article.slug;

  return (
    <BrowseLayout breadcrumbs={breadcrumbs} title={title} titleAppearance="page">
      <Box>
        <ArticlePageHero article={article} />
        <Container>
          <ArticleContent
            blocks={article.content}
            youtubeLink={article.youtubeLink}
            youtubeTitle={title}
            motos={article.relatedMotos}
            companies={article.relatedCompanies}
            markdownComponents={markdownComponents}
          />
          <ArticleFooter article={article} />
        </Container>
        <RelatedArticlesCarousel articles={relatedArticles} />
      </Box>
    </BrowseLayout>
  );
}
