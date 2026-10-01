"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Show } from "../../../../generic/atoms/layout/Show/Show.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { AutoCarousel } from "../../../../generic/organisms/media/AutoCarousel/AutoCarousel.js";
import { ArticleMediaCard } from "../../media/ArticleMediaCard/ArticleMediaCard.js";
import type { RelatedArticlesCarouselProps } from "./RelatedArticlesCarousel.type.js";

/**
 * Carousel of related article cards; articles are chosen by the host.
 * Note: imports generic `AutoCarousel` organism (layer debt until that is demoted).
 */
export function RelatedArticlesCarousel({
  articles,
  title,
  moreLabel,
  ariaLabel,
  moreHref = "/articulos",
  intervalMs = 5000,
}: RelatedArticlesCarouselProps) {
  if (!articles.length) return null;

  return (
    <Box>
      <Box mt="xl" spaceY="md">
        <Container variant="main">
          <SectionHeader
            action={
              <Show from="sm">
                <Anchor href={moreHref} typography="label" underline="hover">
                  {moreLabel}
                </Anchor>
              </Show>
            }
          >
            {title}
          </SectionHeader>
        </Container>
      </Box>
      <Container variant="wide">
        <AutoCarousel
          ariaLabel={ariaLabel}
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
