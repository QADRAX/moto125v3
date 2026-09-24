import { Box } from "../../../generic/atoms/Box/Box.js";
import { FeaturedMediaCard } from "../FeaturedMediaCard/FeaturedMediaCard.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";

export function HomeFeaturedGrid({ hero, items, className }: HomeFeaturedGridProps) {
  return (
    <Box
      component="section"
      aria-label="Destacados"
      variant="pageWide"
      className={className}
    >
      <FeaturedMediaCard item={hero} size="hero" />
      {items.length > 0 ? (
        <Box variant="homeFeaturedGrid">
          {items.map((item) => (
            <FeaturedMediaCard key={item.href} item={item} size="small" />
          ))}
        </Box>
      ) : null}
    </Box>
  );
}
