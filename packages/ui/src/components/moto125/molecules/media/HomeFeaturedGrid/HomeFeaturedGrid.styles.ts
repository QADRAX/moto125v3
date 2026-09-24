import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { FeaturedMediaCard } from "../FeaturedMediaCard/FeaturedMediaCard.js";
import type { SlotPropsOf } from "../../../../../types/slots.js";
import type { SlotStyleConfig } from "../../../../../types/useSlots.js";

export const homeFeaturedGridSlotComponents = {
  root: Box,
  hero: FeaturedMediaCard,
  grid: Box,
  tile: FeaturedMediaCard,
} as const;

export type HomeFeaturedGridSlotMap = typeof homeFeaturedGridSlotComponents;

export const homeFeaturedGridSlotPropsDefaults = {
  root: {
    component: "section" as const,
    sx: { mx: "auto" as const, maxWidth: "page" as const },
  },
  grid: {
    sx: {
      mt: "xs" as const,
      display: "grid" as const,
      gridCols: 1 as const,
      gridColsSm: 3 as const,
      gap: "xs" as const,
    },
  },
} satisfies SlotPropsOf<HomeFeaturedGridSlotMap>;

export const homeFeaturedGridStyles = {
  slots: homeFeaturedGridSlotComponents,
  slotProps: homeFeaturedGridSlotPropsDefaults,
} as const satisfies SlotStyleConfig<HomeFeaturedGridSlotMap>;
