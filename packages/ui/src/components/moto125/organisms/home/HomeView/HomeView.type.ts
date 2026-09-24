import type { Article } from "@moto125/domain-types";
import type { FeaturedMediaItem } from "../../../molecules/media/FeaturedMediaCard/FeaturedMediaCard.type.js";
import type { Sx } from "../../../../../utils/sx.js";
import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { HomeViewSlotMap } from "./HomeView.styles.js";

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
  className?: string;
  sx?: Sx;
};

export type HomeViewProps = HomeViewOwnProps &
  CreateSlotsAndSlotProps<HomeViewSlotMap>;
