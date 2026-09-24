import type { FeaturedMediaItem } from "../FeaturedMediaCard/FeaturedMediaCard.type.js";

/** Props for {@link HomeFeaturedGrid}: home hero plus secondary featured tiles. */
export type HomeFeaturedGridProps = {
  hero: FeaturedMediaItem;
  items: FeaturedMediaItem[];
  className?: string;
};
