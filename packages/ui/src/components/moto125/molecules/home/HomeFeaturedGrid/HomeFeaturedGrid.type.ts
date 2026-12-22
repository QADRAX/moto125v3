import type * as React from "react";
import type { FeaturedMediaItem } from "../../media/FeaturedMediaCard/FeaturedMediaCard.type.js";

/** Props for {@link HomeFeaturedGrid}: home hero plus secondary featured tiles. */
export type HomeFeaturedGridOwnProps = {
  hero: FeaturedMediaItem;
  items: FeaturedMediaItem[];
};

export type HomeFeaturedGridProps = HomeFeaturedGridOwnProps &
  Pick<React.HTMLAttributes<HTMLElement>, "aria-label">;
