import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { HomeFeaturedGrid } from "../../../molecules/media/HomeFeaturedGrid/HomeFeaturedGrid.js";
import { ArticleCategorySection } from "../../../molecules/home/ArticleCategorySection/ArticleCategorySection.js";
import type { HomeViewProps } from "./HomeView.type.js";

/**
 * Home page view: featured hero grid + category article sections.
 */
export function HomeView({
  featured,
  categories,
  className,
  sx,
}: HomeViewProps) {
  return (
    <Box className={className} sx={sx}>
      <HomeFeaturedGrid hero={featured.hero} items={featured.items} />
      {categories.map((category) => (
        <ArticleCategorySection
          key={category.title}
          title={category.title}
          moreHref={category.moreHref}
          articles={category.articles}
        />
      ))}
    </Box>
  );
}
