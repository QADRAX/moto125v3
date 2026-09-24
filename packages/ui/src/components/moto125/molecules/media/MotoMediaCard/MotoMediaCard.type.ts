import type { Moto } from "@moto125/domain-types";
import type { MediaCardProps } from "../MediaCard/MediaCard.type.js";

/** Props for {@link MotoMediaCard}: {@link MediaCard} bound to a catalog `Moto`. */
export type MotoMediaCardOwnProps = {
  moto: Moto;
};

export type MotoMediaCardProps = MotoMediaCardOwnProps & Omit<MediaCardProps, "item" | "slots" | "slotProps">;
