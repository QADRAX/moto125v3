"use client";

import * as React from "react";
import { Box } from "../../../generic/atoms/Box/Box.js";
import { Container } from "../../../generic/atoms/Container/Container.js";
import { Anchor } from "../../../generic/atoms/Anchor/Anchor.js";
import { SectionHeader } from "../../../generic/molecules/SectionHeader/SectionHeader.js";
import { AutoCarousel } from "../../../generic/organisms/AutoCarousel/AutoCarousel.js";
import { ArticleMediaCard } from "../ArticleMediaCard/ArticleMediaCard.js";
import { cn } from "../../../../utils/cn.js";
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
    <Box className={cn(className)}>
      <Container className="mt-10">
        <SectionHeader
          action={
            <Anchor
              href={moreHref}
              className="hidden sm:inline-block text-sm font-heading uppercase text-[var(--color-primary)] hover:underline"
            >
              {moreLabel}
            </Anchor>
          }
        >
          {title}
        </SectionHeader>
      </Container>
      <Container className="max-w-screen-xl">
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
