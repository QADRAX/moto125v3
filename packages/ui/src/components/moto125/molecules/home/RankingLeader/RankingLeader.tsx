import { compareMotoName } from "../../../../../utils/compare/catalog.js";
import {
  compareFigureNumber,
  compareFigureUnit,
} from "../../../../../utils/compare/figure.js";
import { Anchor } from "../../../../shared/atoms/actions/Anchor/Anchor.js";
import { RankMark } from "../../../../shared/atoms/data/RankMark/RankMark.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Image } from "../../../../shared/atoms/media/Image/Image.js";
import { CardMedia } from "../../../../shared/atoms/surfaces/CardMedia/CardMedia.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { RankingLeaderProps } from "./RankingLeader.type.js";

/** First place of a ranking: its figure and its photo, leading to its test. */
export function RankingLeader({
  entry,
  metric,
  readTest,
  Link,
}: RankingLeaderProps) {
  const name = compareMotoName(entry);
  return (
    <Anchor
      component={Link}
      href={`/${entry.testSlug}`}
      display="block"
      variant="inherit"
      group
    >
      <Stack
        gap="md"
        p="lg"
        height="full"
        border="default"
        rounded="lg"
        bg="surface"
      >
        <Stack direction="row" align="center" justify="between" gap="md">
          <RankMark position={entry.position} />
          <Text component="span" variant="price">
            {compareFigureNumber(entry.value)}{" "}
            <Text component="span" variant="muted">
              {compareFigureUnit(metric)}
            </Text>
          </Text>
        </Stack>
        <CardMedia aspectRatio="video" skeleton={false}>
          <Image
            src={entry.cutout}
            alt={name}
            fit="contain"
            fullWidth
            boxHeight="full"
            reveal={false}
            interactive
          />
        </CardMedia>
        <Stack direction="row" align="center" justify="between" gap="md" wrap>
          <Heading level={3} appearance="listTitle">
            <Text component="span" textUnderline="hover" tone="inherit">
              {name}
            </Text>
          </Heading>
          <Text component="span" variant="label" tone="primary" weight="bold">
            {readTest} →
          </Text>
        </Stack>
      </Stack>
    </Anchor>
  );
}
