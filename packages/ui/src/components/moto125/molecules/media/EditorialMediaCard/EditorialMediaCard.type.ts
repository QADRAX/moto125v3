import type { MediaCardItem } from "../MediaCard/MediaCard.type.js";

/** Props for {@link EditorialMediaCard}: stacked image + copy (article grids). */
export type EditorialMediaCardOwnProps = {
  item: MediaCardItem;
  /** Media height; `large` also eager-loads and uses the larger title. */
  size?: "small" | "medium" | "large";
  variant?: "flat" | "outlined" | "elevation";
};

export type EditorialMediaCardProps = EditorialMediaCardOwnProps;
