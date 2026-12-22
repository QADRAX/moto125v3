"use client";

import { useUi } from "../../../../../contexts/UiProvider/UiProvider.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Container } from "../../../../shared/atoms/layout/Container/Container.js";
import { SectionIntro } from "../../../../shared/molecules/content/SectionIntro/SectionIntro.js";
import { MoreLink } from "../../../../shared/molecules/navigation/MoreLink/MoreLink.js";
import { AutoCarousel } from "../../../../shared/organisms/media/AutoCarousel/AutoCarousel.js";
import { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import type { RelatedArticlesCarouselProps } from "./RelatedArticlesCarousel.type.js";

/**
 * Carousel of related article cards; articles are chosen by the host.
 * Organism: composes the generic `AutoCarousel` organism.
 */
export function RelatedArticlesCarousel({
  articles,
  title,
  moreLabel,
  ariaLabel,
  moreHref = "/articulos",
  intervalMs = 5000,
}: RelatedArticlesCarouselProps) {
  const { Link } = useUi();
  if (!articles.length) return null;

  return (
    <Box mt="xl">
      <Container variant="main">
        <SectionIntro
          title={title}
          action={<MoreLink href={moreHref} label={moreLabel} Link={Link} />}
        />
      </Container>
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
