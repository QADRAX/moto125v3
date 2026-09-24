import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { AutoCarousel } from "../../../../generic/organisms/media/AutoCarousel/AutoCarousel.js";
import { ArticleMediaCard } from "../../../molecules/media/ArticleMediaCard/ArticleMediaCard.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const relatedArticlesCarouselSlotComponents = {
  root: Box,
  headerWrap: Container,
  header: SectionHeader,
  moreLink: Anchor,
  carouselWrap: Container,
  carousel: AutoCarousel,
  card: ArticleMediaCard,
} as const;

export type RelatedArticlesCarouselSlotMap =
  typeof relatedArticlesCarouselSlotComponents;

export const relatedArticlesCarouselSlotPropsDefaults = {
  moreLink: {
    variant: "default" as const,
    underline: "hover" as const,
    sx: {
      inlineFrom: "sm",
      fontSize: "sm",
      font: "heading",
      textTransform: "uppercase",
      color: "primary",
    },
  },
  carouselWrap: { variant: "wide" as const },
  carousel: { pauseOnTouchDrag: true, snap: true },
} satisfies SlotPropsOf<RelatedArticlesCarouselSlotMap>;

export const relatedArticlesCarouselStyles = {
  slots: relatedArticlesCarouselSlotComponents,
  slotProps: relatedArticlesCarouselSlotPropsDefaults,
} as const satisfies SlotStyleConfig<RelatedArticlesCarouselSlotMap>;
