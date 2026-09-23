import type { Article } from "@moto125/domain-types";
import type { MediaCardProps } from "../../../generic/organisms/MediaCard/MediaCard.type.js";

export type ArticleMediaCardOwnProps = {
  article: Article;
  emphasis?: boolean;
};

export type ArticleMediaCardProps = ArticleMediaCardOwnProps &
  Omit<MediaCardProps, "item">;
