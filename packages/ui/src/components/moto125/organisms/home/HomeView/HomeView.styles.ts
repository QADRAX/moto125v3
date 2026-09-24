import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HomeFeaturedGrid } from "../../../molecules/media/HomeFeaturedGrid/HomeFeaturedGrid.js";
import { ArticleCategorySection } from "../../../molecules/home/ArticleCategorySection/ArticleCategorySection.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const homeViewSlotComponents = {
  root: Box,
  featuredGrid: HomeFeaturedGrid,
  categorySection: ArticleCategorySection,
} as const;

export type HomeViewSlotMap = typeof homeViewSlotComponents;

export const homeViewSlotPropsDefaults = {} satisfies SlotPropsOf<HomeViewSlotMap>;

export const homeViewStyles = {
  slots: homeViewSlotComponents,
  slotProps: homeViewSlotPropsDefaults,
} as const satisfies SlotStyleConfig<HomeViewSlotMap>;
