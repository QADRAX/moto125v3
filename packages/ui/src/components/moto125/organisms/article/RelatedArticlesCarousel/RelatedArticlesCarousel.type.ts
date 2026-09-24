import type { Article } from "@moto125/domain-types";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import type { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import type { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import type { AutoCarousel } from "../../../../generic/organisms/media/AutoCarousel/AutoCarousel.js";
import type { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";

type RelatedArticlesCarouselSlotMap = {
  root: typeof Box;
  headerWrap: typeof Container;
  header: typeof SectionHeader;
  moreLink: typeof Anchor;
  carouselWrap: typeof Container;
  carousel: typeof AutoCarousel;
  card: typeof ArticleMediaCard;
};

/**
 * Props for {@link RelatedArticlesCarousel}: horizontal list of related article cards.
 */
export type RelatedArticlesCarouselOwnProps = {
  /** Pre-selected related articles (caller runs `selectRelatedArticles`). */
  articles: Article[];
  title?: string;
  moreHref?: string;
  moreLabel?: string;
  intervalMs?: number;
  className?: string;
};

export type RelatedArticlesCarouselProps = RelatedArticlesCarouselOwnProps &
  CreateSlotsAndSlotProps<RelatedArticlesCarouselSlotMap>;
