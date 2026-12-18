import type { MediaCardItem } from "../MediaCard/MediaCard.type.js";

/** Props for {@link MediaCardCopy}: title → meta + type row of a media tile. */
export type MediaCardCopyOwnProps = {
  item: MediaCardItem;
  /** `featured` sits on a dark image overlay (light, muted meta). */
  tone: "editorial" | "featured";
  titleLevel: 2 | 3;
  titleAppearance:
    | "hero"
    | "heroCompact"
    | "cardEmphasis"
    | "cardEmphasisLarge";
  badgeWeight?: "bold" | "semibold";
  badgeMb?: "sm";
};

export type MediaCardCopyProps = MediaCardCopyOwnProps;
