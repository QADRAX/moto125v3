import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { MotoMediaCard } from "../../media/MotoMediaCard/MotoMediaCard.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articleRelatedMotosSectionSlotComponents = {
  root: Box,
  header: SectionHeader,
  grid: EntityGrid,
  card: MotoMediaCard,
} as const;

export type ArticleRelatedMotosSectionSlotMap =
  typeof articleRelatedMotosSectionSlotComponents;

export const articleRelatedMotosSectionSlotPropsDefaults = {
  root: {
    component: "section" as const,
  },
} satisfies SlotPropsOf<ArticleRelatedMotosSectionSlotMap>;

export const articleRelatedMotosSectionStyles = {
  slots: articleRelatedMotosSectionSlotComponents,
  slotProps: articleRelatedMotosSectionSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticleRelatedMotosSectionSlotMap>;
