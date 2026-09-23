import { MediaCard } from "../../../generic/organisms/MediaCard/MediaCard.js";
import { mapArticleToMediaCardItem } from "../../mappers/mediaCardMappers.js";
import type { ArticleMediaCardProps } from "./ArticleMediaCard.type.js";

export function ArticleMediaCard({
  article,
  emphasis,
  ...mediaCardProps
}: ArticleMediaCardProps) {
  return (
    <MediaCard
      {...mediaCardProps}
      item={mapArticleToMediaCardItem(article, { emphasis })}
    />
  );
}
