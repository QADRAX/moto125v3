import type { Article } from "@moto125/domain-types";
import type { FeaturedMediaItem } from "../../../molecules/media/FeaturedMediaCard/FeaturedMediaCard.type.js";

export type HomeCategoryBlock = {
  title: string;
  moreHref: string;
  articles: Article[];
};

/** Props for {@link HomeView}: home page main content. */
export type HomeViewOwnProps = {
  featured: {
    hero: FeaturedMediaItem;
    items: FeaturedMediaItem[];
  };
  categories: HomeCategoryBlock[];
};

export type HomeViewProps = HomeViewOwnProps;
