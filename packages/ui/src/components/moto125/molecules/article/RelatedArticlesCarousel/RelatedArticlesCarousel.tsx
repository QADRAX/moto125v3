"use client";

import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Container } from "../../../../shared/atoms/layout/Container/Container.js";
import { Show } from "../../../../shared/atoms/layout/Show/Show.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { SectionHeader } from "../../../../shared/molecules/content/SectionHeader/SectionHeader.js";
import { AutoCarousel } from "../../../../shared/organisms/media/AutoCarousel/AutoCarousel.js";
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
