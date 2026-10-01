"use client";

import * as React from "react";
import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Show } from "../../../../generic/atoms/layout/Show/Show.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { AutoCarousel } from "../../../../generic/organisms/media/AutoCarousel/AutoCarousel.js";
import { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";
import type { RelatedArticlesCarouselProps } from "./RelatedArticlesCarousel.type.js";

/**
 * Carousel of related article cards; articles are chosen by the host (e.g. shared tags).
 */
export function RelatedArticlesCarousel({
  articles,
  title,
  moreHref = "/articulos",
  moreLabel,
  intervalMs = 5000,
}: RelatedArticlesCarouselProps) {
  const m = useUiMessages();
  if (!articles.length) return null;

  const heading = title ?? m.related.carouselTitle;
  const more = moreLabel ?? m.common.more;
  const aria = m.related.carouselAria;

  return (
    <Box>
      <Box mt="xl" spaceY="md">
        <Container>
          <SectionHeader
            action={
              <Show from="sm">
                <Anchor href={moreHref} typography="label" underline="hover">
                  {more}
                </Anchor>
              </Show>
            }
          >
            {heading}
          </SectionHeader>
        </Container>
      </Box>
      <Container variant="wide">
        <AutoCarousel
          ariaLabel={aria}
          intervalMs={intervalMs}
          pauseOnTouchDrag
          snap
        >
          {articles.map((a) => (
            <ArticleMediaCard key={a.documentId ?? a.id} article={a} emphasis />
          ))}
        </AutoCarousel>
      </Container>
    </Box>
  );
}
