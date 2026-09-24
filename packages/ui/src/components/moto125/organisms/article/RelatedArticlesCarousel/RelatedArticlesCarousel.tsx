"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { AutoCarousel } from "../../../../generic/organisms/media/AutoCarousel/AutoCarousel.js";
import { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import type { RelatedArticlesCarouselProps } from "./RelatedArticlesCarousel.type.js";

/**
 * Carousel of related article cards; articles are chosen by the host (e.g. shared tags).
 */
export function RelatedArticlesCarousel({
  articles,
  title = "te puede interesar",
  moreHref = "/articulos",
  moreLabel = "Ver más",
  intervalMs = 5000,
  className,
}: RelatedArticlesCarouselProps) {
  const m = useUiMessages();
  if (!articles.length) return null;

  return (
    <Box className={className}>
      <Box sx={{ mt: "xl", spaceY: "md" }}>
        <Container>
          <SectionHeader
            action={
              <Anchor
                href={moreHref}
                variant="default"
                underline="hover"
                sx={{
                  inlineFrom: "sm",
                  fontSize: "sm",
                  font: "heading",
                  textTransform: "uppercase",
                  color: "primary",
                }}
              >
                {moreLabel}
              </Anchor>
            }
          >
            {title}
          </SectionHeader>
        </Container>
      </Box>
      <Container variant="wide">
        <AutoCarousel
          ariaLabel="Artículos relacionados"
          intervalMs={intervalMs}
          pauseOnTouchDrag
          snap
        >
          {articles.map((a) => (
            <ArticleMediaCard
              key={a.documentId ?? a.id}
              article={a}
              emphasis
            />
          ))}
        </AutoCarousel>
      </Container>
    </Box>
  );
}
