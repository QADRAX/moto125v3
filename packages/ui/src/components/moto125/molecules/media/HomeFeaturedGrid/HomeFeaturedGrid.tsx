import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { FeaturedMediaCard } from "../FeaturedMediaCard/FeaturedMediaCard.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";

export function HomeFeaturedGrid({ hero, items, className }: HomeFeaturedGridProps) {
  return (
    <Box
      component="section"
      aria-label="Destacados"
      sx={{ mx: "auto", maxWidth: "pageWide" }}
      className={className}
    >
      <FeaturedMediaCard item={hero} size="hero" />
      {items.length > 0 ? (
        <Box sx={{ mt: "xs", display: "grid", gridCols: "featured", gap: "xs" }}>
          {items.map((item) => (
            <FeaturedMediaCard key={item.href} item={item} size="small" />
          ))}
        </Box>
      ) : null}
    </Box>
  );
}
