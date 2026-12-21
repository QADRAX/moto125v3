import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Section } from "../../../../shared/molecules/content/Section/Section.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import { FeaturedMediaCard } from "../../media/FeaturedMediaCard/FeaturedMediaCard.js";
import type { HomeLeadProps } from "./HomeLead.type.js";

/**
 * Opening of the home page, edge to edge: the lead story large and the next
 * ones as photos beside it (below it on phones), all in sight at once.
 */
export function HomeLead({ hero, items, "aria-label": label }: HomeLeadProps) {
  return (
    <Section aria-label={label} mt="none">
      <Grid columns={1} columnsLg={items.length ? 3 : 1} gap="xs">
        <Box colSpanLg={items.length ? 2 : 1}>
          <FeaturedMediaCard item={hero} size="lead" />
        </Box>
        {items.length ? (
          <Grid columns={1} columnsSm={3} columnsLg={1} gap="xs">
            {items.map((item) => (
              <FeaturedMediaCard key={item.href} item={item} size="side" />
            ))}
          </Grid>
        ) : null}
      </Grid>
    </Section>
  );
}
