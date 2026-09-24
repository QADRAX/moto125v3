import type { Article } from "@moto125/domain-types";
import type { MediaCardProps } from "../MediaCard/MediaCard.type.js";

/** Props for {@link ArticleMediaCard}: {@link MediaCard} bound to an `Article`. */
export type ArticleMediaCardOwnProps = {
  article: Article;
  emphasis?: boolean;
};

export type ArticleMediaCardProps = ArticleMediaCardOwnProps &
  Omit<MediaCardProps, "item" | "slots" | "slotProps">;
