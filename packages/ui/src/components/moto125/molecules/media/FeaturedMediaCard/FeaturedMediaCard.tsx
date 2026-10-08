import { Stack } from "../../../../generic/atoms/layout/Stack/Stack.js";
import { Heading } from "../../../../generic/atoms/typography/Heading/Heading.js";
import { Text } from "../../../../generic/atoms/typography/Text/Text.js";
import { Badge } from "../../../../generic/atoms/feedback/Badge/Badge.js";
import { ScrollImmersiveHero } from "../../../../generic/molecules/media/ScrollImmersiveHero/ScrollImmersiveHero.js";
import { MediaCard } from "../MediaCard/MediaCard.js";
import type { FeaturedMediaCardProps } from "./FeaturedMediaCard.type.js";

/** Home hero / rail tile — immersive hero or featured small {@link MediaCard}. */
export function FeaturedMediaCard({
  item,
  size = "hero",
}: FeaturedMediaCardProps) {
  if (size === "hero") {
    const hasMetaRow = Boolean(item.meta || item.badgeLabel);
    return (
      <ScrollImmersiveHero
        src={item.imageUrl}
        alt={item.imageAlt ?? item.title}
        href={item.href}
        linkAriaLabel={item.title}
      >
        <Heading level={2} appearance="hero">
          {item.title}
        </Heading>
        {hasMetaRow ? (
          <Stack direction="row" align="center" gap="xs" mt="xs">
            {item.meta ? (
              <Text component="p" variant="caption" tone="whiteMuted" mb="none">
                {item.meta}
              </Text>
            ) : null}
            {item.badgeLabel ? (
              <Badge
                ml={item.meta ? "sm" : undefined}
                weight="bold"
                mb="sm"
              >
                {item.badgeLabel}
              </Badge>
            ) : null}
          </Stack>
        ) : null}
      </ScrollImmersiveHero>
    );
  }

  return <MediaCard item={item} appearance="featured" size="small" />;
}
