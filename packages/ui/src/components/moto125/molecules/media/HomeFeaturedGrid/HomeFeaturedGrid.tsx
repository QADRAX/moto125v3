"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { FeaturedMediaCard } from "../FeaturedMediaCard/FeaturedMediaCard.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";

export function HomeFeaturedGrid({ hero, items }: HomeFeaturedGridProps) {
  return (
    <Box mx="auto" maxWidth="xl" width="full">
      <Section aria-label="Destacados" mt="none">
        <FeaturedMediaCard item={hero} size="hero" />
        {items.length > 0 ? (
          <Box mt="xs">
            <EntityGrid columns={1} columnsSm={3} gap="xs">
              {items.map((item) => (
                <FeaturedMediaCard key={item.href} item={item} size="small" />
              ))}
            </EntityGrid>
          </Box>
        ) : null}
      </Section>
    </Box>
  );
}
