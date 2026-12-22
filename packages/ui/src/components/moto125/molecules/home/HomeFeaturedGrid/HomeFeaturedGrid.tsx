"use client";

import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { FeaturedMediaCard } from "../../media/FeaturedMediaCard/FeaturedMediaCard.js";
import type { HomeFeaturedGridProps } from "./HomeFeaturedGrid.type.js";

/** Opening of the home page: the lead story large, the next three below it. */
export function HomeFeaturedGrid({
  hero,
  items,
  "aria-label": label,
}: HomeFeaturedGridProps) {
  return (
    <Box mx="auto" maxWidth="xl" width="full">
      <Section aria-label={label} mt="none">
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
