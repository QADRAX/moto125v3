import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import type { MotoKeyFactsProps } from "./MotoKeyFacts.type.js";
import { keyFacts } from "./MotoKeyFacts.utils.js";

/** The figures a buyer compares first, at a glance. */
export function MotoKeyFacts({ ficha, labels }: MotoKeyFactsProps) {
  const facts = keyFacts(ficha, labels);

  return facts.length ? (
    <Grid columns={2} gap="sm">
      {facts.map((fact) => (
        <Box
          key={fact.label}
          component="dl"
          p="md"
          border="default"
          rounded="md"
        >
          <Text component="dt" variant="caption" mb="none">
            {fact.label}
          </Text>
          <Text component="dd" variant="subtitle" weight="bold" mb="none">
            {fact.value}
          </Text>
        </Box>
      ))}
    </Grid>
  ) : null;
}
