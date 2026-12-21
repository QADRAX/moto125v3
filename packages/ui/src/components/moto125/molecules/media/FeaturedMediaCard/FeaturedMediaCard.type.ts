import type { MediaCardItem } from "../MediaCard/MediaCard.type.js";

/** Featured tile payload — alias of {@link MediaCardItem}. */
export type FeaturedMediaItem = MediaCardItem;

/** Props for {@link FeaturedMediaCard}: large or small featured article/moto tile. */
export type FeaturedMediaCardOwnProps = {
  item: FeaturedMediaItem;
  size?: "hero" | "lead" | "side" | "small";
};

export type FeaturedMediaCardProps = FeaturedMediaCardOwnProps;
