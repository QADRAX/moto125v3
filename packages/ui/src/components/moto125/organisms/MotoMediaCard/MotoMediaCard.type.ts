import type { Moto } from "@moto125/domain-types";
import type { MediaCardProps } from "../../../generic/organisms/MediaCard/MediaCard.type.js";

export type MotoMediaCardOwnProps = {
  moto: Moto;
};

export type MotoMediaCardProps = MotoMediaCardOwnProps & Omit<MediaCardProps, "item">;
