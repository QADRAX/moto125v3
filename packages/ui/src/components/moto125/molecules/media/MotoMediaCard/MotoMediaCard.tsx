import { MediaCard } from "../MediaCard/MediaCard.js";
import { mapMotoToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import type { MotoMediaCardProps } from "./MotoMediaCard.type.js";

export function MotoMediaCard({ moto, ...mediaCardProps }: MotoMediaCardProps) {
  return <MediaCard {...mediaCardProps} item={mapMotoToMediaCardItem(moto)} />;
}
