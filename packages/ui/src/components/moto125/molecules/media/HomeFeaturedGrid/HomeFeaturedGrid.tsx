"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { AutoFillGrid } from "../../../../generic/molecules/layout/AutoFillGrid/AutoFillGrid.js";
import { FeaturedMediaCard } from "../FeaturedMediaCard/FeaturedMediaCard.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";

export function HomeFeaturedGrid({ hero, items, className }: HomeFeaturedGridProps) {
  return (
    <Box
      component="section"
      aria-label="Destacados"
      sx={{ mx: "auto", maxWidth: "full" }}
      className={className}
    >
      <FeaturedMediaCard item={hero} size="hero" />
      {items.length > 0 ? (
        <AutoFillGrid min="sm" gap="xs" sx={{ mt: "xs" }}>
          {items.map((item) => (
            <FeaturedMediaCard key={item.href} item={item} size="small" />
          ))}
        </AutoFillGrid>
      ) : null}
    </Box>
  );
}
