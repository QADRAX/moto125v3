import { SpecIcon } from "../../../../shared/atoms/icons/SpecIcon.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Grid } from "../../../../shared/molecules/layout/Grid/Grid.js";
import type { MotoKeyFactsProps } from "./MotoKeyFacts.type.js";
import { keyFacts } from "./MotoKeyFacts.utils.js";

/** The figures a buyer compares first, at a glance. */
export function MotoKeyFacts({
  ficha,
  labels,
  appearance = "boxes",
}: MotoKeyFactsProps) {
  const facts = keyFacts(ficha, labels);
  const boxes = appearance === "boxes";

  return facts.length ? (
    <Grid columns={2} gap={boxes ? "sm" : "md"}>
      {facts.map((fact) => (
        <Stack
          key={fact.label}
          direction="row"
          align={boxes ? "stretch" : "center"}
          gap="sm"
        >
          {boxes ? null : (
            <Text component="span" tone="primary" shrink={0}>
              <SpecIcon name={fact.icon} size={24} />
            </Text>
          )}
          <Box
            component="dl"
            grow
            {...(boxes
              ? { p: "md", border: "default", rounded: "md" }
              : { my: "none" })}
          >
            <Text component="dt" variant="caption" mb="none">
              {fact.label}
            </Text>
            <Text component="dd" variant="subtitle" weight="bold" mb="none">
              {fact.value}
            </Text>
          </Box>
        </Stack>
      ))}
    </Grid>
  ) : null;
}
