import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { CompanyMediaCard } from "../../media/CompanyMediaCard/CompanyMediaCard.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articleRelatedCompaniesSectionSlotComponents = {
  root: Box,
  header: SectionHeader,
  grid: EntityGrid,
  card: CompanyMediaCard,
} as const;

export type ArticleRelatedCompaniesSectionSlotMap =
  typeof articleRelatedCompaniesSectionSlotComponents;

export const articleRelatedCompaniesSectionSlotPropsDefaults = {
  root: {
    component: "section" as const,
  },
} satisfies SlotPropsOf<ArticleRelatedCompaniesSectionSlotMap>;

export const articleRelatedCompaniesSectionStyles = {
  slots: articleRelatedCompaniesSectionSlotComponents,
  slotProps: articleRelatedCompaniesSectionSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticleRelatedCompaniesSectionSlotMap>;
