import { Skeleton } from "../../../../shared/atoms/feedback/Skeleton/Skeleton.js";
import { Box } from "../../../../shared/atoms/layout/Box/Box.js";
import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { CardMedia } from "../../../../shared/atoms/surfaces/CardMedia/CardMedia.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import type { CompareMotoCardSkeletonProps } from "./CompareMotoCardSkeleton.type.js";

/** Motos on their way, laid out as {@link CompareMotoCard}. */
export function CompareMotoCardSkeleton({
  count = 12,
}: CompareMotoCardSkeletonProps) {
  return Array.from({ length: count }, (_, i) => (
    <Box key={i} aria-hidden="true">
      <Box overflow="hidden" rounded="md">
        <CardMedia aspectRatio="video" />
      </Box>
      <Stack gap="none" pt="xs">
        <Text component="span" variant="columnName">
          <Skeleton line width={`${75 - (i % 3) * 12}%`} />
        </Text>
        <Text component="span" variant="caption">
          <Skeleton line width="45%" />
        </Text>
      </Stack>
    </Box>
  ));
}
