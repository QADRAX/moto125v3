import { Stack } from "../../../../shared/atoms/layout/Stack/Stack.js";
import { Heading } from "../../../../shared/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../shared/atoms/typography/Text/Text.js";
import { Badge } from "../../../../shared/atoms/feedback/Badge/Badge.js";
import type { MediaCardCopyProps } from "./MediaCardCopy.type.js";

/** Shared title → meta + badge order for editorial and featured tiles. */
export function MediaCardCopy({
  item,
  tone,
  titleLevel,
  titleAppearance,
  badgeWeight,
  badgeMb,
}: MediaCardCopyProps) {
  const isFeatured = tone === "featured";
  const hasMetaRow = Boolean(item.meta || item.badgeLabel);

  return (
    <>
      <Heading level={titleLevel} appearance={titleAppearance}>
        {item.title}
      </Heading>
      {hasMetaRow ? (
        <Stack direction="row" align="center" gap="xs" mt="xs">
          {item.meta ? (
            <Text
              component="p"
              variant={isFeatured ? "caption" : "meta"}
              tone={isFeatured ? "whiteMuted" : undefined}
              mb="none"
            >
              {item.meta}
            </Text>
          ) : null}
          {item.badgeLabel ? (
            <Badge
              ml={item.meta ? "sm" : undefined}
              weight={badgeWeight}
              mb={badgeMb}
            >
              {item.badgeLabel}
            </Badge>
          ) : null}
        </Stack>
      ) : null}
    </>
  );
}
