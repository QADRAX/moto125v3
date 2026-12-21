import type { Article } from "@moto125/domain-types";
import type {
  MotoRanking,
  RankingGroupKey,
} from "../../../../../utils/compare/ranking.js";
import type { TypeSummary } from "../../../../../utils/compare/typeSummary.js";
import type { FeaturedMediaItem } from "../../../molecules/media/FeaturedMediaCard/FeaturedMediaCard.type.js";
import type { HomeBrand } from "../HomeBrands/HomeBrands.type.js";

export type HomeCategoryBlock = {
  title: string;
  /** One sentence under the title. */
  description?: string;
  moreHref: string;
  articles: Article[];
};

/** Props for {@link HomeView}: home page main content. */
export type HomeViewOwnProps = {
  featured: {
    hero: FeaturedMediaItem;
    items: FeaturedMediaItem[];
  };
  /** Article rows; a block of motos follows each one. */
  categories: HomeCategoryBlock[];
  /** Blocks of motos: each one shows only when there is data for it. */
  rankings?: MotoRanking[];
  /** Picture of each class in the rankings switch. */
  rankingIcons?: Partial<Record<RankingGroupKey, string>>;
  types?: TypeSummary[];
  brands?: HomeBrand[];
};

export type HomeViewProps = HomeViewOwnProps;
