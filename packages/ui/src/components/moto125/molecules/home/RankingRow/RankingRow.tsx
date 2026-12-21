import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import {
  compareFigureGap,
  compareFigureNumber,
  compareFigureUnit,
} from "../../../../../utils/compare/figure.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { MeterBar } from "../../../../shared/atoms/data/MeterBar/MeterBar.js";
import { RankMark } from "../../../../shared/atoms/data/RankMark/RankMark.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { MediaThumb } from "../../../../shared/atoms/layout/MediaThumb/MediaThumb.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { closeness } from "./RankingRow.utils.js";
import type { RankingRowProps } from "./RankingRow.type.js";

/**
 * A place of a ranking, leading to the test of the moto: its figure, how far
 * from the first, and a bar of where it sits among the five.
 */
export function RankingRow({
  entry,
  metric,
  leader,
  last,
  Link,
}: RankingRowProps) {
  return (
    <Anchor
      component={Link}
      href={`/${entry.testSlug}`}
      display="block"
      variant="inherit"
      group
    >
      <Stack direction="row" align="center" gap="md" py="sm">
        <RankMark position={entry.position} />
        <Box shell="rankingThumb">
          <MediaThumb
            src={entry.cutout || entry.photo}
            alt=""
            size="xs"
            variant={entry.cutout ? "logo" : "photo"}
          />
        </Box>
        <Stack gap="xs" minWidthZero grow>
          <Text component="span" variant="columnName" minWidthZero>
            <Text component="span" textUnderline="hover" tone="inherit">
              {compareMotoName(entry)}
            </Text>
          </Text>
          <MeterBar value={closeness(entry.value, leader, last)} />
        </Stack>
        <Stack gap="xs" align="end" shrink={0}>
          <Text component="span" variant="figure">
            {compareFigureNumber(entry.value)}{" "}
            <Text component="span" variant="caption">
              {compareFigureUnit(metric)}
            </Text>
          </Text>
          <Text component="span" variant="caption">
            {compareFigureGap(metric, entry.value, leader)}
          </Text>
        </Stack>
      </Stack>
    </Anchor>
  );
}
