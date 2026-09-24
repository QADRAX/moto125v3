import { Box } from "../../../generic/atoms/Box/Box.js";
import { FeaturedMediaCard } from "../FeaturedMediaCard/FeaturedMediaCard.js";
import { cn } from "../../../../utils/cn.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";

export function HomeFeaturedGrid({ hero, items, className }: HomeFeaturedGridProps) {
  return (
    <Box
      component="section"
      aria-label="Destacados"
      className={cn("mx-auto max-w-page max-w-screen-xl", className)}
    >
      <FeaturedMediaCard item={hero} size="hero" />
      {items.length > 0 ? (
        <Box className="mt-1 grid grid-cols-1 sm:grid-cols-3 gap-1">
          {items.map((item) => (
            <FeaturedMediaCard key={item.href} item={item} size="small" />
          ))}
        </Box>
      ) : null}
    </Box>
  );
}
