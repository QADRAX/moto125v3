import { MediaCard } from "../MediaCard/MediaCard.js";
import { mapArticleToMediaCardItem } from "../../../../../moto125/mappers/mediaCardMappers.js";
import type { ArticleMediaCardProps } from "./ArticleMediaCard.type.js";

/** Article grid tile — {@link MediaCard} with `appearance="editorial"`. */
export function ArticleMediaCard({
  article,
  emphasis,
  appearance = "editorial",
  ...mediaCardProps
}: ArticleMediaCardProps) {
  return (
    <MediaCard
      {...mediaCardProps}
      appearance={appearance}
      item={mapArticleToMediaCardItem(article, { emphasis })}
    />
  );
}
