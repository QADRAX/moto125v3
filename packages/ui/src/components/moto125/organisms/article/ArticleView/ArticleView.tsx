"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { ArticlePageHero } from "../../../molecules/article/ArticlePageHero/ArticlePageHero.js";
import { ArticleContent } from "../../../molecules/article/ArticleContent/ArticleContent.js";
import { ArticleFooter } from "../../../molecules/article/ArticleFooter/ArticleFooter.js";
import { RelatedArticlesCarousel } from "../../../molecules/article/RelatedArticlesCarousel/RelatedArticlesCarousel.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { buildArticleDetailTrail } from "../../../../../utils/catalog/articleBreadcrumbs.js";
import type { ArticleViewProps } from "./ArticleView.type.js";

/**
 * Article detail page: browse trail + hero, content blocks, tag footer, related carousel.
 * Sticky dock reveals after the hero leaves the viewport so the cover sits flush under the site header.
 */
export function ArticleView({
  article,
  relatedArticles = [],
  markdownComponents,
  breadcrumbs,
}: ArticleViewProps) {
  const m = useUiMessages();
  const title = article.title ?? article.slug;
  const heroRef = React.useRef<HTMLDivElement>(null);
  const trail =
    breadcrumbs ??
    buildArticleDetailTrail({
      articlesLabel: m.nav.articulos,
      typeLabel: article.articleType?.name,
      articleLabel: title,
    });

  return (
    <BrowseLayout
      breadcrumbs={trail}
      title={title}
      titleAppearance="page"
      dockReveal="past-sentinel"
      dockRevealSentinelRef={heroRef}
    >
      <Box>
        <Box ref={heroRef} data-article-hero="">
          <ArticlePageHero
            article={article}
            labels={{
              authorLabel: m.article.authorLabel,
              photosLabel: m.article.photosLabel,
              actionLabel: m.article.actionLabel,
            }}
          />
        </Box>
        <Container variant="main">
          <ArticleContent
            blocks={article.content}
            youtubeLink={article.youtubeLink}
            youtubeTitle={title}
            motos={article.relatedMotos}
            companies={article.relatedCompanies}
            markdownComponents={markdownComponents}
            labels={{
              videoTitle: m.article.videoTitle,
              videoEmbed: m.article.videoEmbed,
              relatedMotos: m.article.relatedMotos,
              relatedCompanies: m.article.relatedCompanies,
            }}
          />
          <ArticleFooter article={article} />
        </Container>
        <RelatedArticlesCarousel
          articles={relatedArticles}
          title={m.related.carouselTitle}
          moreLabel={m.common.more}
          ariaLabel={m.related.carouselAria}
        />
      </Box>
    </BrowseLayout>
  );
}
