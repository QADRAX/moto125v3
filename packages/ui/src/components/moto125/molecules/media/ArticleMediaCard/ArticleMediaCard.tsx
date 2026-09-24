import { MediaCard } from "../MediaCard/MediaCard.js";
import { mapArticleToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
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
