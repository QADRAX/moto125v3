import { MediaCard } from "../MediaCard/MediaCard.js";
import type { FeaturedMediaCardProps } from "./FeaturedMediaCard.type.js";

/** Home hero / rail tile — {@link MediaCard} with `appearance="featured"`. */
export function FeaturedMediaCard({
  item,
  size = "hero",
}: FeaturedMediaCardProps) {
  return <MediaCard item={item} appearance="featured" size={size} />;
}
