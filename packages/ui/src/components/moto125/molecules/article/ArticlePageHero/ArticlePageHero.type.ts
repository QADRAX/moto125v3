import type { Article } from "@moto125/domain-types";
import type { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import type { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import type { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import type { YouTubeLink } from "../../../../generic/molecules/media/YouTubeLink/YouTubeLink.js";

/** Props for {@link ArticlePageHero}: cover, title, and meta for an article detail page. */
export type ArticlePageHeroOwnProps = {
  article: Article;
  className?: string;
};

export type ArticlePageHeroProps = ArticlePageHeroOwnProps;
