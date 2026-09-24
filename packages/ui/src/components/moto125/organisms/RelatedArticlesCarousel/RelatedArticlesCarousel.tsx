"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Container } from "../../../generic/atoms/Container/Container.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
import { SectionHeader } from "../../../generic/molecules/SectionHeader/SectionHeader.js";
import { AutoCarousel } from "../../../generic/organisms/AutoCarousel/AutoCarousel.js";
import { ArticleMediaCard } from "../ArticleMediaCard/ArticleMediaCard.js";
import type { RelatedArticlesCarouselProps } from "./RelatedArticlesCarousel.type.js";

/**
 * Related articles carousel with drag/inertia — parity with moto125-ui
 * RelatedArticlesCarousel (data supplied by parent; no server cookies).
 */
export function RelatedArticlesCarousel({
  articles,
  title = "te puede interesar",
  moreHref = "/articulos",
  moreLabel = "Ver más",
  intervalMs = 5000,
  className,
}: RelatedArticlesCarouselProps) {
  if (!articles.length) return null;

  return (
    <Box className={className}>
      <Box sx={{ mt: "section", spaceY: "md" }}>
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
