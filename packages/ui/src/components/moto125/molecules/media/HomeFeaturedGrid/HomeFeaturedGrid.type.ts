import type { FeaturedMediaItem } from "../FeaturedMediaCard/FeaturedMediaCard.type.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { HomeFeaturedGridSlotMap } from "./HomeFeaturedGrid.styles.js";

/** Props for {@link HomeFeaturedGrid}: home hero plus secondary featured tiles. */
export type HomeFeaturedGridOwnProps = {
  hero: FeaturedMediaItem;
  items: FeaturedMediaItem[];
  className?: string;
};

export type HomeFeaturedGridProps = HomeFeaturedGridOwnProps &
  CreateSlotsAndSlotProps<HomeFeaturedGridSlotMap>;
