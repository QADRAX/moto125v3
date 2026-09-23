import { MediaCard } from "../../../generic/organisms/MediaCard/MediaCard.js";
import { mapMotoToMediaCardItem } from "../../mappers/mediaCardMappers.js";
import type { MotoMediaCardProps } from "./MotoMediaCard.type.js";

export function MotoMediaCard({ moto, ...mediaCardProps }: MotoMediaCardProps) {
  return <MediaCard {...mediaCardProps} item={mapMotoToMediaCardItem(moto)} />;
}
