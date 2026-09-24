import { Container } from "../../../../generic/atoms/layout/Container/Container.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Pagination } from "../../../../generic/molecules/navigation/Pagination/Pagination.js";
import { ArticleEmphasisGrid } from "../../../molecules/media/ArticleEmphasisGrid/ArticleEmphasisGrid.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const articlesListViewSlotComponents = {
  root: Container,
  title: Heading,
  grid: ArticleEmphasisGrid,
  pagination: Pagination,
} as const;

export type ArticlesListViewSlotMap = typeof articlesListViewSlotComponents;

export const articlesListViewSlotPropsDefaults = {
  title: {
    level: 1,
    sx: { mb: "md", fontSize: "2xl", fontWeight: "bold" },
  },
} satisfies SlotPropsOf<ArticlesListViewSlotMap>;

export const articlesListViewStyles = {
  slots: articlesListViewSlotComponents,
  slotProps: articlesListViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<ArticlesListViewSlotMap>;
