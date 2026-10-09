"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { BrowseLayout } from "../../browse/BrowseLayout/BrowseLayout.js";
import { ArticlePageHero } from "../../../molecules/article/ArticlePageHero/ArticlePageHero.js";
import { ArticleContent } from "../../../molecules/article/ArticleContent/ArticleContent.js";
import { ArticleFooter } from "../../../molecules/article/ArticleFooter/ArticleFooter.js";
import { RelatedArticlesCarousel } from "../../../molecules/article/RelatedArticlesCarousel/RelatedArticlesCarousel.js";
import { ArticleOutlineMenu } from "../../../molecules/article/ArticleOutlineMenu/ArticleOutlineMenu.js";
import { ArticleWatchDock } from "../../../molecules/article/ArticleWatchDock/ArticleWatchDock.js";
import {
  ARTICLE_OUTLINE_MIN_ITEMS,
  ARTICLE_SECTION_IDS,
} from "../../../molecules/article/ArticleOutlineMenu/ArticleOutlineMenu.constants.js";
import { useArticleOutline } from "../../../molecules/article/ArticleOutlineMenu/ArticleOutlineMenu.hooks.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import { buildArticleDetailTrail } from "../../../../../utils/catalog/articleBreadcrumbs.js";
import type { ArticleViewProps } from "./ArticleView.type.js";

/**
 * Article detail page: browse trail + hero, content blocks, tag footer, related carousel.
 * Sticky dock reveals after the hero leaves the viewport so the cover sits flush under the site header.
 * Watch dock (video + brand/moto) lives in the bottom ActionDock.
 */
export function ArticleView({
  article,
  relatedArticles = [],
  watchDock = null,
  markdownComponents,
  breadcrumbs,
}: ArticleViewProps) {
  const m = useUiMessages();
  const title = article.title ?? article.slug;
  const heroRef = React.useRef<HTMLDivElement>(null);
  const bodyRef = React.useRef<HTMLDivElement>(null);
  const { items, activeId, activeIndex, scrollTo } = useArticleOutline(
    bodyRef,
    {
      root: {
        id: ARTICLE_SECTION_IDS.start,
        label: m.article.outlineIntroLabel,
      },
    },
  );
  const trail =
    breadcrumbs ??
    buildArticleDetailTrail({
      articlesLabel: m.nav.articulos,
      typeLabel: article.articleType?.name,
      articleLabel: title,
    });
  const showOutline = items.length >= ARTICLE_OUTLINE_MIN_ITEMS;

  return (
    <BrowseLayout
      breadcrumbs={trail}
      title={title}
      titleAppearance="page"
      dockReveal="past-sentinel"
      dockRevealSentinelRef={heroRef}
      outline={
        showOutline ? (
          <ArticleOutlineMenu
            label={m.article.outlineLabel}
            items={items}
            activeId={activeId}
            activeIndex={activeIndex}
            onSelect={scrollTo}
          />
        ) : null
      }
      bottom={
        watchDock != null ? (
          <ArticleWatchDock
            data={watchDock}
            labels={{
              toggleVideo: m.article.watchToggleVideo,
              closeVideo: m.article.watchCloseVideo,
              dragVideo: m.article.watchDragVideo,
              resizeVideo: m.article.watchResizeVideo,
            }}
          />
        ) : null
      }
    >
      <Box>
        <Box
          ref={heroRef}
          id={ARTICLE_SECTION_IDS.start}
          data-article-hero=""
        >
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
            ref={bodyRef}
            blocks={article.content}
            youtubeLink={article.youtubeLink}
            youtubeTitle={title}
            motos={article.relatedMotos}
            companies={article.relatedCompanies}
            markdownComponents={markdownComponents}
            showVideo={false}
            showRelated={false}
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
