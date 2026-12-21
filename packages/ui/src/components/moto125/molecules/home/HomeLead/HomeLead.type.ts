import type * as React from "react";
import type { FeaturedMediaItem } from "../../media/FeaturedMediaCard/FeaturedMediaCard.type.js";

/** Props for {@link HomeLead}: the stories that open the home page. */
export type HomeLeadOwnProps = {
  hero: FeaturedMediaItem;
  items: FeaturedMediaItem[];
};

export type HomeLeadProps = HomeLeadOwnProps &
  Pick<React.HTMLAttributes<HTMLElement>, "aria-label">;
