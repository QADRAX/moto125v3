import type { FeaturedMediaItem } from "../FeaturedMediaCard/FeaturedMediaCard.type.js";

export type HomeFeaturedGridProps = {
  hero: FeaturedMediaItem;
  items: FeaturedMediaItem[];
  className?: string;
};
