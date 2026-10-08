"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { Section } from "../../../../generic/molecules/content/Section/Section.js";
import { FeaturedMediaCard } from "../../media/FeaturedMediaCard/FeaturedMediaCard.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";

export function HomeFeaturedGrid({ hero, items }: HomeFeaturedGridProps) {
  return (
    <Box mx="auto" maxWidth="xl" width="full">
      <Section aria-label="Destacados" mt="none">
        <FeaturedMediaCard item={hero} size="hero" />
        {items.length > 0 ? (
          <Box mt="xs">
            <Grid columns={1} columnsSm={3} gap="xs">
              {items.map((item) => (
                <FeaturedMediaCard key={item.href} item={item} size="small" />
              ))}
            </Grid>
          </Box>
        ) : null}
      </Section>
    </Box>
  );
}
